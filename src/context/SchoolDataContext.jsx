import { useCallback, useEffect, useState } from 'react';
import {
  foundationInfo as defaultFoundationInfo,
  galleryItems as defaultGalleryItems,
  newsItems as defaultNewsItems,
  ppdbInfo as defaultPpdbInfo,
  units as defaultUnits,
} from '../data/schoolData';
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient';
import { SchoolDataContext } from './useSchoolData';

const LOCAL_STORAGE_KEY = 'almanshuriyah_local_cms_v1';

function loadLocalPreviewState() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function SchoolDataProvider({ children }) {
  const initialLocal = !isSupabaseConfigured ? loadLocalPreviewState() : null;

  const [foundationInfo, setFoundationInfo] = useState(
    initialLocal?.foundationInfo || defaultFoundationInfo
  );
  const [units, setUnits] = useState(initialLocal?.units || defaultUnits);
  const [newsItems, setNewsItems] = useState(initialLocal?.newsItems || defaultNewsItems);
  const [galleryItems, setGalleryItems] = useState(
    initialLocal?.galleryItems || defaultGalleryItems
  );
  const [ppdbInfo, setPpdbInfo] = useState(initialLocal?.ppdbInfo || defaultPpdbInfo);
  const [ppdbRegistrations, setPpdbRegistrations] = useState(
    initialLocal?.ppdbRegistrations || []
  );

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [hasRemoteData, setHasRemoteData] = useState({
    news: false,
    gallery: false,
    units: false,
    settings: false,
  });

  // Simpan state lokal saat mode pratinjau (tanpa Supabase)
  useEffect(() => {
    if (isSupabaseConfigured) return;
    try {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({
          foundationInfo,
          units,
          newsItems,
          galleryItems,
          ppdbInfo,
          ppdbRegistrations,
        })
      );
    } catch {
      // Abaikan jika kuota localStorage penuh (misal upload foto base64 terlalu besar)
    }
  }, [foundationInfo, units, newsItems, galleryItems, ppdbInfo, ppdbRegistrations]);

  const fetchPublicData = useCallback(async () => {
    if (!supabase) return;
    try {
      const [newsRes, galleryRes, unitsRes, settingsRes] = await Promise.all([
        supabase.from('news').select('*').order('id', { ascending: false }),
        supabase.from('gallery').select('*').order('id', { ascending: false }),
        supabase.from('units').select('*'),
        supabase.from('site_settings').select('*'),
      ]);

      const remoteFlags = {
        news: Boolean(newsRes.data && newsRes.data.length > 0),
        gallery: Boolean(galleryRes.data && galleryRes.data.length > 0),
        units: Boolean(unitsRes.data && unitsRes.data.length > 0),
        settings: Boolean(settingsRes.data && settingsRes.data.length > 0),
      };
      setHasRemoteData(remoteFlags);

      if (remoteFlags.news) {
        setNewsItems(
          newsRes.data.map((row) => ({
            id: row.id,
            category: row.category,
            date: row.date_label,
            title: row.title,
            excerpt: row.excerpt,
            content: Array.isArray(row.content) ? row.content : [row.excerpt],
            highlight: row.highlight,
          }))
        );
      }

      if (remoteFlags.gallery) {
        setGalleryItems(
          galleryRes.data.map((row) => ({
            id: row.id,
            category: row.category,
            tag: row.tag,
            date: row.date_label,
            title: row.title,
            caption: row.caption,
            image: row.image_url,
          }))
        );
      }

      if (remoteFlags.units) {
        const mergedUnits = { ...defaultUnits };
        unitsRes.data.forEach((row) => {
          if (row.id && row.data) {
            mergedUnits[row.id] = { ...defaultUnits[row.id], ...row.data, id: row.id };
          }
        });
        setUnits(mergedUnits);
      }

      if (remoteFlags.settings) {
        settingsRes.data.forEach((row) => {
          if (row.key === 'foundation' && row.data) {
            setFoundationInfo({ ...defaultFoundationInfo, ...row.data });
          }
          if (row.key === 'ppdb' && row.data) {
            setPpdbInfo({ ...defaultPpdbInfo, ...row.data });
          }
        });
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPpdbRegistrations = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from('ppdb_registrations')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) {
      setPpdbRegistrations(data);
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) fetchPublicData();
    });

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session || null);
      if (data.session) {
        fetchPpdbRegistrations();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession || null);
      if (nextSession) {
        fetchPpdbRegistrations();
      } else {
        setPpdbRegistrations([]);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [fetchPublicData, fetchPpdbRegistrations]);

  // --- AUTH ---
  const signInAdmin = async (email, password) => {
    if (!supabase) return { error: new Error('Supabase belum dikonfigurasi') };
    return supabase.auth.signInWithPassword({ email, password });
  };

  const signOutAdmin = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  // --- SEED DATA AWAL KE SUPABASE ---
  const seedInitialDataToSupabase = async () => {
    if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

    // Seed site_settings
    await supabase.from('site_settings').upsert([
      { key: 'foundation', data: defaultFoundationInfo },
      { key: 'ppdb', data: defaultPpdbInfo },
    ]);

    // Seed units
    await supabase.from('units').upsert(
      Object.values(defaultUnits).map((u) => ({
        id: u.id,
        data: u,
      }))
    );

    // Seed news jika masih kosong
    const { count: newsCount } = await supabase
      .from('news')
      .select('*', { count: 'exact', head: true });
    if (!newsCount) {
      await supabase.from('news').insert(
        defaultNewsItems.map((n) => ({
          category: n.category,
          date_label: n.date,
          title: n.title,
          excerpt: n.excerpt,
          content: n.content,
          highlight: Boolean(n.highlight),
        }))
      );
    }

    // Seed gallery jika masih kosong
    const { count: galCount } = await supabase
      .from('gallery')
      .select('*', { count: 'exact', head: true });
    if (!galCount) {
      await supabase.from('gallery').insert(
        defaultGalleryItems.map((g) => ({
          category: g.category,
          tag: g.tag,
          date_label: g.date,
          title: g.title,
          caption: g.caption,
          image_url: g.image,
        }))
      );
    }

    await fetchPublicData();
  };

  // --- CRUD BERITA ---
  const saveNewsItem = async (payload, editId = null) => {
    const contentArray = Array.isArray(payload.content)
      ? payload.content
      : String(payload.content || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

    if (supabase) {
      const row = {
        category: payload.category,
        date_label: payload.date,
        title: payload.title,
        excerpt: payload.excerpt,
        content: contentArray.length ? contentArray : [payload.excerpt],
        highlight: Boolean(payload.highlight),
      };
      const query = editId
        ? supabase.from('news').update(row).eq('id', editId)
        : supabase.from('news').insert([row]);
      const { error } = await query;
      if (error) throw error;
      await fetchPublicData();
      return;
    }

    if (editId) {
      setNewsItems((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...item, ...payload, content: contentArray } : item
        )
      );
    } else {
      setNewsItems((prev) => [
        { id: Date.now(), ...payload, content: contentArray },
        ...prev,
      ]);
    }
  };

  const deleteNewsItem = async (id) => {
    if (supabase) {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) throw error;
      await fetchPublicData();
      return;
    }
    setNewsItems((prev) => prev.filter((item) => item.id !== id));
  };

  // --- UPLOAD FOTO & CRUD GALERI ---
  const uploadMediaFile = async (file) => {
    if (supabase) {
      const ext = file.name.split('.').pop() || 'jpg';
      const fileName = `gallery/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const { error } = await supabase.storage
        .from('school-media')
        .upload(fileName, file, { upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from('school-media').getPublicUrl(fileName);
      return data.publicUrl;
    }

    // Fallback pratinjau lokal: ubah ke DataURL
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
      reader.readAsDataURL(file);
    });
  };

  const addGalleryItem = async (payload) => {
    if (supabase) {
      const { error } = await supabase.from('gallery').insert([
        {
          category: payload.category,
          tag: payload.tag || 'Kegiatan',
          date_label: payload.date,
          title: payload.title,
          caption: payload.caption || '',
          image_url: payload.image,
        },
      ]);
      if (error) throw error;
      await fetchPublicData();
      return;
    }

    setGalleryItems((prev) => [{ id: `gal-${Date.now()}`, ...payload }, ...prev]);
  };

  const deleteGalleryItem = async (id) => {
    if (supabase) {
      const { error } = await supabase.from('gallery').delete().eq('id', id);
      if (error) throw error;
      await fetchPublicData();
      return;
    }
    setGalleryItems((prev) => prev.filter((item) => item.id !== id));
  };

  // --- UPDATE UNIT (MI / MTs / MA) ---
  const saveUnit = async (unitId, updatedUnit) => {
    const nextUnit = { ...units[unitId], ...updatedUnit, id: unitId };
    if (supabase) {
      const { error } = await supabase
        .from('units')
        .upsert({ id: unitId, data: nextUnit, updated_at: new Date().toISOString() });
      if (error) throw error;
      await fetchPublicData();
      return;
    }
    setUnits((prev) => ({ ...prev, [unitId]: nextUnit }));
  };

  // --- UPDATE PROFIL YAYASAN & PPDB INFO ---
  const saveFoundationInfo = async (updatedFoundation) => {
    const next = { ...foundationInfo, ...updatedFoundation };
    if (supabase) {
      const { error } = await supabase
        .from('site_settings')
        .upsert({ key: 'foundation', data: next, updated_at: new Date().toISOString() });
      if (error) throw error;
      await fetchPublicData();
      return;
    }
    setFoundationInfo(next);
  };

  const savePpdbInfo = async (updatedPpdb) => {
    const next = { ...ppdbInfo, ...updatedPpdb };
    if (supabase) {
      const { error } = await supabase
        .from('site_settings')
        .upsert({ key: 'ppdb', data: next, updated_at: new Date().toISOString() });
      if (error) throw error;
      await fetchPublicData();
      return;
    }
    setPpdbInfo(next);
  };

  // --- PPDB REGISTRATIONS ---
  const submitPpdbRegistration = async (form) => {
    const record = {
      unit_id: form.unitId,
      student_name: form.studentName,
      origin_school: form.originSchool,
      parent_name: form.parentName,
      parent_phone: form.parentPhone,
      notes: form.notes || '',
      status: 'baru',
    };

    if (supabase) {
      await supabase.from('ppdb_registrations').insert([record]);
      return;
    }

    setPpdbRegistrations((prev) => [
      { id: Date.now(), ...record, created_at: new Date().toISOString() },
      ...prev,
    ]);
  };

  const updatePpdbRegistrationStatus = async (id, status) => {
    if (supabase) {
      const { error } = await supabase
        .from('ppdb_registrations')
        .update({ status })
        .eq('id', id);
      if (error) throw error;
      await fetchPpdbRegistrations();
      return;
    }
    setPpdbRegistrations((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row))
    );
  };

  const deletePpdbRegistration = async (id) => {
    if (supabase) {
      const { error } = await supabase.from('ppdb_registrations').delete().eq('id', id);
      if (error) throw error;
      await fetchPpdbRegistrations();
      return;
    }
    setPpdbRegistrations((prev) => prev.filter((row) => row.id !== id));
  };

  const resetLocalPreview = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setFoundationInfo(defaultFoundationInfo);
    setUnits(defaultUnits);
    setNewsItems(defaultNewsItems);
    setGalleryItems(defaultGalleryItems);
    setPpdbInfo(defaultPpdbInfo);
    setPpdbRegistrations([]);
  };

  return (
    <SchoolDataContext.Provider
      value={{
        foundationInfo,
        units,
        newsItems,
        galleryItems,
        ppdbInfo,
        ppdbRegistrations,
        loading,
        isSupabaseConfigured,
        session,
        hasRemoteData,
        signInAdmin,
        signOutAdmin,
        seedInitialDataToSupabase,
        saveNewsItem,
        deleteNewsItem,
        uploadMediaFile,
        addGalleryItem,
        deleteGalleryItem,
        saveUnit,
        saveFoundationInfo,
        savePpdbInfo,
        submitPpdbRegistration,
        updatePpdbRegistrationStatus,
        deletePpdbRegistration,
        resetLocalPreview,
      }}
    >
      {children}
    </SchoolDataContext.Provider>
  );
}
