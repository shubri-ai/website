import { makeAutoObservable } from 'mobx';

export type SectionId = 'about' | 'expertise' | 'chisel-3d' | 'leadership' | 'contact';

export class NavigationStore {
  mobileMenuOpen = false;
  productsMenuOpen = false;
  activeSection: SectionId = 'about';
  /** Section to scroll to once the home page has rendered (set when leaving another page). */
  pendingSection: SectionId | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  toggleProductsMenu(): void {
    this.productsMenuOpen = !this.productsMenuOpen;
  }

  openProductsMenu(): void {
    this.productsMenuOpen = true;
  }

  closeProductsMenu(): void {
    this.productsMenuOpen = false;
  }

  closeAllMenus(): void {
    this.mobileMenuOpen = false;
    this.productsMenuOpen = false;
  }

  setActiveSection(section: SectionId): void {
    this.activeSection = section;
  }

  setPendingSection(section: SectionId | null): void {
    this.pendingSection = section;
  }

  navigateToSection(section: SectionId): void {
    this.activeSection = section;
    this.mobileMenuOpen = false;
    this.productsMenuOpen = false;
    if (typeof document !== 'undefined') {
      const element = document.getElementById(section);
      if (element && typeof element.scrollIntoView === 'function') {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}
