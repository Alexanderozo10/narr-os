/**
 * @file clientsService.test.ts
 * @description Tests for CRM Clients Service
 */

import { clientsService } from '../clientsService';
import { ClientStatus, ClientPriority } from '@/types/crm';

// Mock the Supabase client
jest.mock('@supabase/ssr', () => ({
  createBrowserClient: jest.fn(() => ({
    from: jest.fn((tableName) => ({
      select: jest.fn().mockReturnThis(),
      insert: jest.fn().mockReturnThis(),
      update: jest.fn().mockReturnThis(),
      eq: jest.fn().mockReturnThis(),
      is: jest.fn().mockReturnThis(),
      order: jest.fn().mockReturnThis(),
      or: jest.fn().mockReturnThis(),
      single: jest.fn().mockReturnThis(),
    })),
  })),
}));

describe('ClientsService', () => {
  it('should be defined', () => {
    expect(clientsService).toBeDefined();
  });

  it('should have getAllClients method', () => {
    expect(clientsService.getAllClients).toBeDefined();
    expect(typeof clientsService.getAllClients).toBe('function');
  });

  it('should have getClientById method', () => {
    expect(clientsService.getClientById).toBeDefined();
    expect(typeof clientsService.getClientById).toBe('function');
  });

  it('should have getClientsByStatus method', () => {
    expect(clientsService.getClientsByStatus).toBeDefined();
    expect(typeof clientsService.getClientsByStatus).toBe('function');
  });

  it('should have searchClients method', () => {
    expect(clientsService.searchClients).toBeDefined();
    expect(typeof clientsService.searchClients).toBe('function');
  });

  it('should have createClient method', () => {
    expect(clientsService.createClient).toBeDefined();
    expect(typeof clientsService.createClient).toBe('function');
  });

  it('should have updateClient method', () => {
    expect(clientsService.updateClient).toBeDefined();
    expect(typeof clientsService.updateClient).toBe('function');
  });

  it('should have deleteClient method', () => {
    expect(clientsService.deleteClient).toBeDefined();
    expect(typeof clientsService.deleteClient).toBe('function');
  });

  it('should have getClientsByPriority method', () => {
    expect(clientsService.getClientsByPriority).toBeDefined();
    expect(typeof clientsService.getClientsByPriority).toBe('function');
  });

  it('should have getClientsByCity method', () => {
    expect(clientsService.getClientsByCity).toBeDefined();
    expect(typeof clientsService.getClientsByCity).toBe('function');
  });
});
