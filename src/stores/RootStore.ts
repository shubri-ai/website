import { NavigationStore } from './NavigationStore';
import { ChiselStore } from './ChiselStore';
import { ProfileStore } from './ProfileStore';
import { ContactStore } from './ContactStore';

export class RootStore {
  readonly navigationStore: NavigationStore;
  readonly chiselStore: ChiselStore;
  readonly profileStore: ProfileStore;
  readonly contactStore: ContactStore;

  constructor() {
    this.navigationStore = new NavigationStore();
    this.chiselStore = new ChiselStore();
    this.profileStore = new ProfileStore();
    this.contactStore = new ContactStore();
  }
}
