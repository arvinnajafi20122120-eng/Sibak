/// <reference types="vite/client" />
import { createClient } from '@supabase/supabase-js';

const rawUrl = (import.meta.env?.VITE_SUPABASE_URL as string) || 'https://ibalmftextljvgiwlcth.supabase.co';
const supabaseKey = (import.meta.env?.VITE_SUPABASE_ANON_KEY as string) || 'sb_publishable__LKIpUPuUZEmrqd8z58Pyw_6nX9HelY';

// Normalize URL: remove trailing /rest/v1/ if included
const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '');

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true
  }
});

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

/**
 * Test live connection to Supabase instance
 */
export async function testSupabaseConnection(): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  try {
    const { error } = await supabase.from('users').select('id').limit(1);
    // If error code is 42P01 (relation does not exist) or similar, it means server reached Supabase
    if (error && error.code !== 'PGRST301' && error.code !== '42P01') {
      console.warn('Supabase test connection returned:', error.message);
    }
    return true;
  } catch (err) {
    console.warn('Supabase connection test failed:', err);
    return false;
  }
}

/**
 * Generic helper to safely fetch from Supabase table with optional alternative table name
 */
export async function fetchFromSupabase<T>(tableName: string, fallbackTableName?: string): Promise<T[]> {
  if (!isSupabaseConfigured) return [];
  try {
    const { data, error } = await supabase.from(tableName).select('*');
    if (!error && data && data.length > 0) {
      return data as T[];
    }

    // Try fallback table name if primary had error or was empty
    if (fallbackTableName) {
      const { data: fallbackData, error: fallbackError } = await supabase.from(fallbackTableName).select('*');
      if (!fallbackError && fallbackData && fallbackData.length > 0) {
        return fallbackData as T[];
      }
    }

    return [];
  } catch (err) {
    console.warn(`Supabase fetch failed for table ${tableName}:`, err);
    return [];
  }
}

/**
 * Generic helper to safely upsert/insert data into Supabase table
 */
export async function saveToSupabase<T extends { id: string }>(tableName: string, record: T, fallbackTableName?: string): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  try {
    const { error } = await supabase.from(tableName).upsert(record);
    if (fallbackTableName) {
      try {
        await supabase.from(fallbackTableName).upsert(record);
      } catch {
        // ignore fallback table missing error
      }
    }
    if (error) {
      console.warn(`Supabase upsert error on ${tableName}:`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`Supabase write error on ${tableName}:`, err);
    return false;
  }
}

/**
 * Generic helper to save multiple records
 */
export async function saveBatchToSupabase<T extends { id: string }>(tableName: string, records: T[], fallbackTableName?: string): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  if (records.length === 0) return true;
  try {
    const { error } = await supabase.from(tableName).upsert(records);
    if (fallbackTableName) {
      try {
        await supabase.from(fallbackTableName).upsert(records);
      } catch {
        // ignore fallback table missing error
      }
    }
    if (error) {
      console.warn(`Supabase batch upsert error on ${tableName}:`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`Supabase batch write error on ${tableName}:`, err);
    return false;
  }
}

/**
 * Helper to delete a record by ID from Supabase
 */
export async function deleteFromSupabase(tableName: string, id: string, fallbackTableName?: string): Promise<boolean> {
  if (!isSupabaseConfigured) return false;
  try {
    const { error } = await supabase.from(tableName).delete().eq('id', id);
    if (fallbackTableName) {
      try {
        await supabase.from(fallbackTableName).delete().eq('id', id);
      } catch {
        // ignore fallback table missing error
      }
    }
    if (error) {
      console.warn(`Supabase delete error on ${tableName}:`, error.message);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`Supabase delete error on ${tableName}:`, err);
    return false;
  }
}

