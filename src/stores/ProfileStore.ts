import { makeAutoObservable } from 'mobx';
import {
  LEADERSHIP_MILESTONES,
  type LeadershipMilestone,
  type LeadershipRegion,
} from '../data/siteContent';

export class ProfileStore {
  selectedRegion: LeadershipRegion = 'all';
  expandedMilestoneId: string | null = LEADERSHIP_MILESTONES[0]?.id ?? null;

  constructor() {
    makeAutoObservable(this);
  }

  get filteredMilestones(): LeadershipMilestone[] {
    if (this.selectedRegion === 'all') {
      return LEADERSHIP_MILESTONES;
    }
    return LEADERSHIP_MILESTONES.filter((item) => item.region === this.selectedRegion);
  }

  get milestoneCount(): number {
    return this.filteredMilestones.length;
  }

  setRegion(region: LeadershipRegion): void {
    this.selectedRegion = region;
    const firstMatch = this.filteredMilestones[0];
    if (firstMatch && !this.filteredMilestones.some((m) => m.id === this.expandedMilestoneId)) {
      this.expandedMilestoneId = firstMatch.id;
    }
  }

  toggleMilestone(id: string): void {
    this.expandedMilestoneId = this.expandedMilestoneId === id ? null : id;
  }
}
