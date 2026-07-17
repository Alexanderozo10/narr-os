/**
 * @file crm.test.ts
 * @description Tests for CRM Types
 */

import {
  ClientStatus,
  ClientPriority,
  FollowupType,
  FollowupResult,
  OpportunityStatus,
  ClientOrigin,
  CRMClient,
  CRMCompany,
  CRMOpportunity,
  CRMFollowup,
  CRMStats,
  CRMFilters,
  CRMPipelineStats,
} from '@/types/crm';

describe('CRM Types', () => {
  describe('Enums', () => {
    it('should have ClientStatus enum', () => {
      expect(ClientStatus.PROSPECT).toBe('prospect');
      expect(ClientStatus.CONTACTED).toBe('contacted');
      expect(ClientStatus.CLIENT).toBe('client');
      expect(ClientStatus.SUPPLIER).toBe('supplier');
      expect(ClientStatus.ALLY).toBe('ally');
      expect(ClientStatus.INACTIVE).toBe('inactive');
    });

    it('should have ClientPriority enum', () => {
      expect(ClientPriority.CRITICAL).toBe('critical');
      expect(ClientPriority.HIGH).toBe('high');
      expect(ClientPriority.MEDIUM).toBe('medium');
      expect(ClientPriority.LOW).toBe('low');
    });

    it('should have FollowupType enum', () => {
      expect(FollowupType.CALL).toBe('call');
      expect(FollowupType.EMAIL).toBe('email');
      expect(FollowupType.MEETING).toBe('meeting');
      expect(FollowupType.MESSAGE).toBe('message');
      expect(FollowupType.VISIT).toBe('visit');
    });

    it('should have OpportunityStatus enum', () => {
      expect(OpportunityStatus.DISCOVERY).toBe('discovery');
      expect(OpportunityStatus.PROPOSAL).toBe('proposal');
      expect(OpportunityStatus.NEGOTIATION).toBe('negotiation');
      expect(OpportunityStatus.WON).toBe('won');
      expect(OpportunityStatus.LOST).toBe('lost');
    });
  });

  describe('Interfaces', () => {
    it('should allow CRMClient interface', () => {
      const client: CRMClient = {
        id: '123',
        user_id: '456',
        name: 'Test Client',
        email: 'test@example.com',
        phone: '123456789',
        status: ClientStatus.PROSPECT,
        priority: ClientPriority.HIGH,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      expect(client.id).toBe('123');
      expect(client.name).toBe('Test Client');
      expect(client.status).toBe('prospect');
    });

    it('should allow CRMCompany interface', () => {
      const company: CRMCompany = {
        id: '123',
        user_id: '456',
        name: 'Test Company',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      expect(company.id).toBe('123');
      expect(company.name).toBe('Test Company');
    });

    it('should allow CRMOpportunity interface', () => {
      const opportunity: CRMOpportunity = {
        id: '123',
        user_id: '456',
        client_id: '789',
        name: 'Test Opportunity',
        value: 1000,
        probability: 50,
        status: OpportunityStatus.PROPOSAL,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      expect(opportunity.id).toBe('123');
      expect(opportunity.value).toBe(1000);
      expect(opportunity.probability).toBe(50);
    });

    it('should allow CRMFollowup interface', () => {
      const followup: CRMFollowup = {
        id: '123',
        user_id: '456',
        client_id: '789',
        type: FollowupType.CALL,
        title: 'Initial call',
        scheduled_date: new Date().toISOString(),
        completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      expect(followup.id).toBe('123');
      expect(followup.type).toBe('call');
      expect(followup.completed).toBe(false);
    });

    it('should allow CRMStats interface', () => {
      const stats: CRMStats = {
        total_clients: 10,
        active_clients: 8,
        prospects: 5,
        pending_followups: 3,
        closed_sales: 2,
        active_opportunities: 7,
        expected_revenue: 50000,
        conversion_rate: 0.5,
      };

      expect(stats.total_clients).toBe(10);
      expect(stats.conversion_rate).toBe(0.5);
    });
  });
});
