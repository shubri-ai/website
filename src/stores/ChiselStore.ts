import { makeAutoObservable } from 'mobx';
import {
  CHISEL_CAPABILITIES,
  CHISEL_PLANS,
  EXPORT_FORMATS,
  type ChiselCapability,
  type ChiselCategory,
  type ChiselPlan,
  type ExportFormatCode,
  type ExportFormatSpec,
} from '../data/siteContent';

export type ReleasePlatform = 'android' | 'ios';
export type WaitlistStatus = 'idle' | 'submitted' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class ChiselStore {
  selectedCategory: ChiselCategory = 'all';
  selectedExportFormat: ExportFormatCode = '3MF';
  selectedTier: 'free' | 'pro' = 'free';
  waitlistPlatform: ReleasePlatform = 'android';
  waitlistEmail = '';
  waitlistStatus: WaitlistStatus = 'idle';
  waitlistError: string | null = null;
  waitlistSubscribers: Array<{ email: string; platform: ReleasePlatform }> = [];

  constructor() {
    makeAutoObservable(this);
  }

  get filteredCapabilities(): ChiselCapability[] {
    if (this.selectedCategory === 'all') {
      return CHISEL_CAPABILITIES;
    }
    return CHISEL_CAPABILITIES.filter((item) => item.category === this.selectedCategory);
  }

  get activeExportSpec(): ExportFormatSpec {
    return (
      EXPORT_FORMATS.find((fmt) => fmt.code === this.selectedExportFormat) ?? EXPORT_FORMATS[0]
    );
  }

  get activePlan(): ChiselPlan {
    return CHISEL_PLANS.find((plan) => plan.id === this.selectedTier) ?? CHISEL_PLANS[0];
  }

  setCategory(category: ChiselCategory): void {
    this.selectedCategory = category;
  }

  setExportFormat(format: ExportFormatCode): void {
    this.selectedExportFormat = format;
  }

  setTier(tier: 'free' | 'pro'): void {
    this.selectedTier = tier;
  }

  setWaitlistPlatform(platform: ReleasePlatform): void {
    this.waitlistPlatform = platform;
  }

  setWaitlistEmail(email: string): void {
    this.waitlistEmail = email;
    if (this.waitlistStatus === 'error') {
      this.waitlistStatus = 'idle';
      this.waitlistError = null;
    }
  }

  submitWaitlist(): boolean {
    const normalized = this.waitlistEmail.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(normalized)) {
      this.waitlistStatus = 'error';
      this.waitlistError = 'Please enter a valid email address for release updates.';
      return false;
    }

    const alreadyJoined = this.waitlistSubscribers.some(
      (entry) => entry.email === normalized && entry.platform === this.waitlistPlatform,
    );

    if (!alreadyJoined) {
      this.waitlistSubscribers.push({
        email: normalized,
        platform: this.waitlistPlatform,
      });
    }

    this.waitlistStatus = 'submitted';
    this.waitlistError = null;
    this.waitlistEmail = '';
    return true;
  }

  resetWaitlist(): void {
    this.waitlistStatus = 'idle';
    this.waitlistError = null;
  }
}
