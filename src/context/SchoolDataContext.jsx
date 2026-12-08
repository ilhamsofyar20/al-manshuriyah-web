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

const LOCAL_STORAGE_KEY = 'mts_almanshuriyah_local_cms_v2';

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
  const [studentGrades, setStudentGrades] = useState(
    initialLocal?.studentGrades || [
      {
        id: 'siswa-1',
        username: 'ahmad.fauzi',
        password: '123456',
        name: 'Ahmad Fauzi',
        nis: '202607001',
        kelas: '7A',
        semester: 'Ganjil 2026/2027',
        subjects: [
          { mapel: 'Al-Qur’an Hadis', nilai: 90 },
          { mapel: 'Fiqih', nilai: 88 },
          { mapel: 'Matematika', nilai: 85 },
          { mapel: 'Bahasa Indonesia', nilai: 89 },
          { mapel: 'IPA Terpadu', nilai: 87 },
          { mapel: 'Bahasa Inggris', nilai: 84 },
        ],
      },
    ]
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
          studentGrades,
        })
      );
    } catch {
      // Abaikan jika kuota localStorage penuh
    }
  }, [foundationInfo, units, newsItems, galleryItems, ppdbInfo, ppdbRegistrations, studentGrades]);

  const fetchPublicData = useCallback(async () => {
    if (!supabase) return;
    try {
      const [newsRes, galleryRes, unitsRes, settingsRes] = await Promise.all([
        supabase.from('news').select('*').order('id', { ascending: false }),
        supabase.from('gallery').select('*').order('id', { ascending: false }),
        supabase.from('units').select('*').eq('id', 'mts'),
        supabase.from('site_settings').select('*'),
      ]);

      // Hanya tampilkan konten MTs / Yayasan (abaikan data lama MI/MA bila ada)
      const validNews = (newsRes.data || []).filter(
        (row) => row.category !== 'MI' && row.category !== 'MA'
      );
      const validGallery = (galleryRes.data || []).filter(
        (row) => row.category !== 'MI' && row.category !== 'MA'
      );

      const remoteFlags = {
        news: validNews.length > 0,
        gallery: validGallery.length > 0,
        units: Boolean(unitsRes.data && unitsRes.data.length > 0),
        settings: Boolean(settingsRes.data && settingsRes.data.length > 0),
      };
      setHasRemoteData(remoteFlags);

      if (remoteFlags.news) {
        const mappedRemote = validNews.map((row, idx) => {
          const rawContent = row.content;
          const paragraphs = Array.isArray(rawContent)
            ? rawContent
            : Array.isArray(rawContent?.paragraphs)
              ? rawContent.paragraphs
              : [row.excerpt];
          const fallbackNews =
            defaultNewsItems.find((d) => d.id === row.id) ||
            defaultNewsItems[idx % defaultNewsItems.length];
          const image =
            (!Array.isArray(rawContent) && rawContent?.image ? rawContent.image : '') ||
            row.image_url ||
            fallbackNews?.image ||
            '';
          const title = typeof row.title === 'string' ? row.title.replace(/\bPPDB\b/g, 'SPMB') : row.title;
          const excerpt = typeof row.excerpt === 'string' ? row.excerpt.replace(/\bPPDB\b/g, 'SPMB') : row.excerpt;
          return {
            id: row.id,
            category: row.category,
            date: row.date_label,
            title,
            excerpt,
            content: paragraphs,
            image,
            highlight: row.highlight,
          };
        });
        let deletedIds = [];
        try {
          deletedIds = JSON.parse(localStorage.getItem('mts_deleted_news_ids') || '[]');
        } catch {
          deletedIds = [];
        }
        const extraDefaults = defaultNewsItems.filter(
          (d) =>
            !deletedIds.includes(d.id) &&
            !mappedRemote.some((r) => r.title === d.title || r.id === d.id)
        );
        setNewsItems([...extraDefaults, ...mappedRemote]);
      }

      if (remoteFlags.gallery) {
        setGalleryItems(
          validGallery.map((row) => ({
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

      if (remoteFlags.units && unitsRes.data[0]?.data) {
        const unitData = { ...defaultUnits.mts, ...unitsRes.data[0].data, id: 'mts' };
        if (unitData.headmaster?.name && /Lukmanul\s+Hakim/i.test(unitData.headmaster.name)) {
          unitData.headmaster = { ...unitData.headmaster, name: 'Opay Sopandi, S.Pd' };
        }
        if (unitData.feeSummary?.spp && /400\.000/i.test(unitData.feeSummary.spp)) {
          unitData.feeSummary = defaultUnits.mts.feeSummary;
        }
        if (
          Array.isArray(unitData.programs) &&
          unitData.programs[0]?.title === 'Klinik Olimpiade (KSM)'
        ) {
          unitData.programs = defaultUnits.mts.programs;
        }
        if (Array.isArray(unitData.achievementItems)) {
          let deletedAchIds = [];
          try {
            deletedAchIds = JSON.parse(localStorage.getItem('mts_deleted_ach_ids') || '[]');
          } catch {
            deletedAchIds = [];
          }
          const extraAch = (defaultUnits.mts.achievementItems || []).filter(
            (d) =>
              !deletedAchIds.includes(d.id) &&
              !unitData.achievementItems.some((r) => r.id === d.id || r.title === d.title)
          );
          unitData.achievementItems = [...extraAch, ...unitData.achievementItems];
        }
        setUnits({ mts: unitData });
      }

      if (remoteFlags.settings) {
        settingsRes.data.forEach((row) => {
          if (row.key === 'foundation' && row.data) {
            const sanitizedFoundation = { ...defaultFoundationInfo, ...row.data };
            if (
              sanitizedFoundation.headmaster?.name &&
              /Lukmanul\s+Hakim/i.test(sanitizedFoundation.headmaster.name)
            ) {
              sanitizedFoundation.headmaster = {
                ...sanitizedFoundation.headmaster,
                name: 'Opay Sopandi, S.Pd',
              };
            }
            if (Array.isArray(sanitizedFoundation.leadership)) {
              sanitizedFoundation.leadership = sanitizedFoundation.leadership.map((item) =>
                item?.name && /Lukmanul\s+Hakim/i.test(item.name)
                  ? { ...item, name: 'Opay Sopandi, S.Pd' }
                  : item
              );
            }
            if (sanitizedFoundation.subTagline && /Tahfidz/i.test(sanitizedFoundation.subTagline)) {
              sanitizedFoundation.subTagline = defaultFoundationInfo.subTagline;
            }
            if (
              Array.isArray(sanitizedFoundation.pillars) &&
              !sanitizedFoundation.pillars.some((p) =>
                /Unggul Prestasi Olahraga/i.test(p?.title || '')
              )
            ) {
              sanitizedFoundation.pillars = defaultFoundationInfo.pillars;
            }
            if (Array.isArray(sanitizedFoundation.sharedFacilities)) {
              sanitizedFoundation.sharedFacilities = sanitizedFoundation.sharedFacilities.map(
                (fac, idx) => {
                  if (fac?.image) return fac;
                  const fallbackFac =
                    defaultFoundationInfo.sharedFacilities.find((d) => d.name === fac.name) ||
                    defaultFoundationInfo.sharedFacilities[idx];
                  return { ...fac, image: fallbackFac?.image || '' };
                }
              );
            }
            if (sanitizedFoundation.waAdminRole && /PPDB/i.test(sanitizedFoundation.waAdminRole)) {
              sanitizedFoundation.waAdminRole = sanitizedFoundation.waAdminRole.replace(/PPDB/gi, 'SPMB');
            }
            setFoundationInfo(sanitizedFoundation);
          }
          if (row.key === 'ppdb' && row.data) {
            setPpdbInfo({ ...defaultPpdbInfo, ...row.data });
          }
          if (row.key === 'student_grades' && Array.isArray(row.data?.items)) {
            setStudentGrades(row.data.items);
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

  // --- SINKRONISASI DATA KHUSUS MTs KE SUPABASE ---
  const seedInitialDataToSupabase = async (replaceOldMultiUnit = false) => {
    if (!supabase) throw new Error('Supabase belum dikonfigurasi.');

    // Simpan pengaturan utama & unit MTs
    await supabase.from('site_settings').upsert([
      { key: 'foundation', data: defaultFoundationInfo },
      { key: 'ppdb', data: defaultPpdbInfo },
    ]);

    await supabase.from('units').upsert([{ id: 'mts', data: defaultUnits.mts }]);

    // Jika diminta bersih total dari sisa MI/MA atau tabel masih kosong
    if (replaceOldMultiUnit) {
      await supabase.from('units').delete().in('id', ['mi', 'ma']);
      await supabase.from('news').delete().neq('id', 0);
      await supabase.from('gallery').delete().neq('id', 0);
    }

    const { count: newsCount } = await supabase
      .from('news')
      .select('*', { count: 'exact', head: true });
    if (!newsCount) {
      await supabase.from('news').insert(
        defaultNewsItems.map((n) => ({
          category: 'MTs',
          date_label: n.date,
          title: n.title,
          excerpt: n.excerpt,
          content: n.image ? { paragraphs: n.content, image: n.image } : n.content,
          highlight: Boolean(n.highlight),
        }))
      );
    }

    const { count: galCount } = await supabase
      .from('gallery')
      .select('*', { count: 'exact', head: true });
    if (!galCount) {
      await supabase.from('gallery').insert(
        defaultGalleryItems.map((g) => ({
          category: 'MTs',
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

    const safeCategory = 'MTs';
    const finalParagraphs = contentArray.length ? contentArray : [payload.excerpt];
    const cleanImage = String(payload.image || '').trim();

    if (supabase) {
      const row = {
        category: safeCategory,
        date_label: payload.date,
        title: payload.title,
        excerpt: payload.excerpt,
        content: cleanImage
          ? { paragraphs: finalParagraphs, image: cleanImage }
          : finalParagraphs,
        highlight: Boolean(payload.highlight),
      };
      if (editId) {
        const { data, error } = await supabase
          .from('news')
          .update(row)
          .eq('id', editId)
          .select();
        if (error) throw error;
        if (!data || data.length === 0) {
          const { error: insertErr } = await supabase.from('news').insert([row]);
          if (insertErr) throw insertErr;
        }
      } else {
        const { error } = await supabase.from('news').insert([row]);
        if (error) throw error;
      }
      await fetchPublicData();
      return;
    }

    if (editId) {
      setNewsItems((prev) =>
        prev.map((item) =>
          item.id === editId
            ? {
                ...item,
                ...payload,
                category: safeCategory,
                content: finalParagraphs,
                image: cleanImage,
              }
            : item
        )
      );
    } else {
      setNewsItems((prev) => [
        {
          id: Date.now(),
          ...payload,
          category: safeCategory,
          content: finalParagraphs,
          image: cleanImage,
        },
        ...prev,
      ]);
    }
  };

  const deleteNewsItem = async (id) => {
    try {
      const deletedIds = JSON.parse(localStorage.getItem('mts_deleted_news_ids') || '[]');
      if (!deletedIds.includes(id)) {
        localStorage.setItem('mts_deleted_news_ids', JSON.stringify([...deletedIds, id]));
      }
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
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

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
      reader.readAsDataURL(file);
    });
  };

  const addGalleryItem = async (payload) => {
    const safeCategory = 'MTs';
    if (supabase) {
      const { error } = await supabase.from('gallery').insert([
        {
          category: safeCategory,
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

    setGalleryItems((prev) => [
      { id: `gal-${Date.now()}`, ...payload, category: safeCategory },
      ...prev,
    ]);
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

  // --- UPDATE PROFIL UNIT MTs ---
  const saveUnit = async (_unitId, updatedUnit) => {
    const nextUnit = { ...units.mts, ...updatedUnit, id: 'mts' };
    if (Array.isArray(updatedUnit.achievementItems)) {
      try {
        const remainingIds = new Set(updatedUnit.achievementItems.map((a) => a.id));
        const deletedDefaults = (defaultUnits.mts.achievementItems || [])
          .filter((d) => !remainingIds.has(d.id))
          .map((d) => d.id);
        localStorage.setItem('mts_deleted_ach_ids', JSON.stringify(deletedDefaults));
      } catch {
        // Abaikan jika localStorage tidak tersedia
      }
    }
    if (supabase) {
      const { error } = await supabase
        .from('units')
        .upsert({ id: 'mts', data: nextUnit, updated_at: new Date().toISOString() });
      if (error) throw error;
      await fetchPublicData();
      return;
    }
    setUnits({ mts: nextUnit });
  };

  // --- UPDATE PROFIL MADRASAH & PPDB INFO ---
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
      unit_id: 'mts',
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

  const saveStudentGrades = async (items) => {
    setStudentGrades(items);
    if (supabase) {
      const { error } = await supabase
        .from('site_settings')
        .upsert({ key: 'student_grades', data: { items } }, { onConflict: 'key' });
      if (error) throw error;
    }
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
        mtsUnit: units.mts || defaultUnits.mts,
        newsItems,
        galleryItems,
        ppdbInfo,
        ppdbRegistrations,
        studentGrades,
        saveStudentGrades,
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
