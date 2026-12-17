import { cache } from 'react';
import { apiUrl } from '@/app/(website)/config';

// Read-only public endpoints (POST is the API's existing contract).
const base = (apiUrl || 'https://modura.salexo.co.in/api/v1').replace(/\/+$/, '');

const request = cache(async (endpoint: string, body: string): Promise<unknown> => {
    const response = await fetch(`${base}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(15000),
    });
    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Public API ${endpoint}: HTTP ${response.status}`);
    const result = await response.json();
    if (result.success !== true) {
        if (/not found/i.test(result.message ?? '')) return null;
        throw new Error(`Public API ${endpoint}: unsuccessful response`);
    }
    return result.data ?? null;
});

export async function getPublicData<T>(endpoint: string, body: Record<string, unknown> = {}): Promise<T | null> {
    return await request(endpoint, JSON.stringify(body)) as T | null;
}

export async function getPublicList<T>(endpoint: string, body: Record<string, unknown> = {}): Promise<T[]> {
    const data = await getPublicData<T[]>(endpoint, body);
    return Array.isArray(data) ? data : [];
}
