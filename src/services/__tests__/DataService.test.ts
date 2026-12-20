// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';

const mockStorage: Record<string, string> = {};

// Hoist global mocks before imports are evaluated
vi.stubGlobal('localStorage', {
  getItem: vi.fn((key) => mockStorage[key] || null),
  setItem: vi.fn((key, value) => { mockStorage[key] = value.toString(); }),
  removeItem: vi.fn((key) => { delete mockStorage[key]; }),
});

vi.stubGlobal('fetch', vi.fn().mockImplementation(async (url, options) => {
  if (options && options.method === 'POST') {
    return {
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ success: true })
    } as any;
  }
  return {
    ok: true,
    headers: { get: () => 'application/json' },
    json: async () => ([])
  } as any;
}));

import { dataService } from '../DataService';

describe('DataService CRUD', () => {
  beforeEach(() => {
    // Reset DataService Cache (since it's a singleton)
    (dataService as any).cache = {};
    (dataService as any).initPromise = null;
    
    // clear mock storage
    for (const key in mockStorage) delete mockStorage[key];
  });

  it('should initialize and fetch all data', async () => {
    await dataService.init();
    expect(fetch).toHaveBeenCalledWith(expect.stringContaining('/api/db/projects'));
    expect(dataService.getProjects()).toEqual([]);
  });

  it('should handle saving new items', async () => {
    // Initialize
    await dataService.init();
    
    const newItem = { title: 'New Course' };
    await dataService.saveItem('courses', newItem);
    
    // It prepends and assigns an ID
    const courses = dataService.getCourses();
    expect(courses.length).toBe(1);
    expect(courses[0].title).toBe('New Course');
    expect(courses[0].id).toBeDefined();
    
    // Verify payload sent
    expect(fetch).toHaveBeenLastCalledWith(
      expect.stringContaining('/api/db/courses'),
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('New Course')
      })
    );
  });

  it('should handle updating existing items', async () => {
    await dataService.init();
    
    // Set up existing data
    (dataService as any).cache['projects'] = [{ id: 999, title: 'Old Project' }];
    
    await dataService.saveItem('projects', { id: 999, title: 'Updated Project' });
    
    const projects = dataService.getProjects();
    expect(projects[0].title).toBe('Updated Project');
  });

  it('should handle deleting items', async () => {
    await dataService.init();
    
    // Override specifically for the delete test's GET request
    vi.mocked(fetch).mockImplementationOnce(async (url, options) => {
      return {
        ok: true,
        headers: { get: () => 'application/json' },
        json: async () => ([{ id: 1, title: 'Keep' }, { id: 2, title: 'Delete' }])
      } as any;
    });

    await dataService.deleteItem('news', 2);
    
    const news = dataService.getNews();
    expect(news.length).toBe(1);
    expect(news[0].id).toBe(1);
  });
});
