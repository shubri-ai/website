import { makeAutoObservable } from 'mobx';

export type SectionId = 'home' | 'expertise' | 'chisel3d' | 'leadership' | 'contact';

export class NavigationStore {
  mobileMenuOpen = false;
  activeSection: SectionId = 'home';

  constructor() {
    makeAutoObservable(this);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  setActiveSection(section: SectionId): void {
    this.activeSection = section;
  }

  navigateToSection(section: SectionId): void {
    this.activeSection = section;
    this.mobileMenuOpen = false;
    if (typeof document !== 'undefined') {
      const element = document.getElementById(section);
      if (element && typeof element.scrollIntoView === 'function') {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}
