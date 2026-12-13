import { createElement } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { NavigationStore } from '../NavigationStore';
import { ChiselStore } from '../ChiselStore';
import { ProfileStore } from '../ProfileStore';
import { ContactStore } from '../ContactStore';
import { RootStore } from '../RootStore';
import { useStores } from '../StoreContext';

describe('NavigationStore', () => {
  it('manages mobile menu, products dropdown, and active section navigation', () => {
    const store = new NavigationStore();
    expect(store.mobileMenuOpen).toBe(false);
    expect(store.productsMenuOpen).toBe(false);
    expect(store.activeSection).toBe('about');

    store.toggleMobileMenu();
    expect(store.mobileMenuOpen).toBe(true);

    store.closeMobileMenu();
    expect(store.mobileMenuOpen).toBe(false);

    store.openProductsMenu();
    expect(store.productsMenuOpen).toBe(true);
    store.toggleProductsMenu();
    expect(store.productsMenuOpen).toBe(false);
    store.toggleProductsMenu();
    expect(store.productsMenuOpen).toBe(true);
    store.closeProductsMenu();
    expect(store.productsMenuOpen).toBe(false);

    store.toggleMobileMenu();
    store.openProductsMenu();
    store.closeAllMenus();
    expect(store.mobileMenuOpen).toBe(false);
    expect(store.productsMenuOpen).toBe(false);

    store.setActiveSection('expertise');
    expect(store.activeSection).toBe('expertise');

    const el = document.createElement('div');
    el.id = 'chisel-3d';
    const scrollSpy = vi.fn();
    el.scrollIntoView = scrollSpy;
    document.body.appendChild(el);

    store.toggleMobileMenu();
    store.openProductsMenu();
    store.navigateToSection('chisel-3d');
    expect(store.activeSection).toBe('chisel-3d');
    expect(store.mobileMenuOpen).toBe(false);
    expect(store.productsMenuOpen).toBe(false);
    expect(scrollSpy).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });

    document.body.removeChild(el);
  });
});

describe('ChiselStore', () => {
  it('filters capabilities, switches export formats, and toggles plans', () => {
    const store = new ChiselStore();
    expect(store.filteredCapabilities.length).toBe(6);
    expect(store.activeExportSpec.code).toBe('3MF');
    expect(store.activePlan.id).toBe('free');

    store.setCategory('modeling');
    expect(store.filteredCapabilities.every((c) => c.category === 'modeling')).toBe(true);
    expect(store.filteredCapabilities.length).toBe(2);

    store.setExportFormat('STEP');
    expect(store.activeExportSpec.code).toBe('STEP');
    expect(store.activeExportSpec.name).toContain('ISO 10303');

    store.setTier('pro');
    expect(store.activePlan.id).toBe('pro');
    expect(store.activePlan.name).toBe('Chisel 3D Pro');
  });

  it('validates and records waitlist signups without duplicates', () => {
    const store = new ChiselStore();
    store.setWaitlistPlatform('ios');
    store.setWaitlistEmail('not-an-email');
    expect(store.submitWaitlist()).toBe(false);
    expect(store.waitlistStatus).toBe('error');
    expect(store.waitlistError).toBeTruthy();

    store.setWaitlistEmail('maker@example.com');
    expect(store.waitlistStatus).toBe('idle');
    expect(store.submitWaitlist()).toBe(true);
    expect(store.waitlistStatus).toBe('submitted');
    expect(store.waitlistSubscribers).toEqual([{ email: 'maker@example.com', platform: 'ios' }]);

    // Submitting same email + platform does not duplicate
    store.setWaitlistEmail('MAKER@EXAMPLE.COM');
    expect(store.submitWaitlist()).toBe(true);
    expect(store.waitlistSubscribers).toHaveLength(1);

    store.resetWaitlist();
    expect(store.waitlistStatus).toBe('idle');
  });
});

describe('ProfileStore', () => {
  it('filters international milestones by region and toggles expansion', () => {
    const store = new ProfileStore();
    expect(store.milestoneCount).toBe(4);
    expect(store.expandedMilestoneId).toBe('ai-infra-lead');

    store.setRegion('australia');
    expect(store.milestoneCount).toBe(2);
    expect(store.filteredMilestones.every((m) => m.region === 'australia')).toBe(true);
    expect(store.expandedMilestoneId).toBe('ex-bill');

    store.toggleMilestone('ex-bill');
    expect(store.expandedMilestoneId).toBeNull();

    store.toggleMilestone('ex-canva');
    expect(store.expandedMilestoneId).toBe('ex-canva');

    store.setRegion('europe');
    expect(store.milestoneCount).toBe(1);
    expect(store.expandedMilestoneId).toBe('ex-loop-zeiss');
  });
});

describe('ContactStore', () => {
  it('validates fields and handles submission lifecycle', () => {
    const store = new ContactStore();
    expect(store.isValid).toBe(false);

    // Invalid name
    expect(store.submit()).toBe(false);
    expect(store.status).toBe('error');
    expect(store.errorMessage).toContain('name');

    // Invalid email
    store.setField('name', 'Alex');
    expect(store.status).toBe('idle');
    store.setField('email', 'invalid');
    expect(store.submit()).toBe(false);
    expect(store.errorMessage).toContain('email');

    // Short message
    store.setField('email', 'alex@studio.io');
    store.setField('message', 'short');
    expect(store.submit()).toBe(false);
    expect(store.errorMessage).toContain('10 characters');

    // Valid submission
    store.setField('topic', 'ai-app');
    store.setField('message', 'Looking to build an offline-first SLM assistant for our hardware team.');
    expect(store.isValid).toBe(true);
    expect(store.submit()).toBe(true);
    expect(store.status).toBe('submitted');
    expect(store.submittedCount).toBe(1);
    expect(store.name).toBe('');

    store.reset();
    expect(store.status).toBe('idle');
  });
});

describe('RootStore and StoreContext', () => {
  it('initializes all child stores', () => {
    const root = new RootStore();
    expect(root.navigationStore).toBeInstanceOf(NavigationStore);
    expect(root.chiselStore).toBeInstanceOf(ChiselStore);
    expect(root.profileStore).toBeInstanceOf(ProfileStore);
    expect(root.contactStore).toBeInstanceOf(ContactStore);
  });

  it('throws when useStores is called outside StoreProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function BrokenConsumer() {
      useStores();
      return null;
    }
    expect(() => render(createElement(BrokenConsumer))).toThrow('useStores must be used within a StoreProvider');
    spy.mockRestore();
  });
});
