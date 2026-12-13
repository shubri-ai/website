import { makeAutoObservable } from 'mobx';

export type InquiryTopic = 'custom-llm' | 'ai-app' | 'chisel3d' | 'other';
export type ContactStatus = 'idle' | 'submitted' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class ContactStore {
  name = '';
  email = '';
  topic: InquiryTopic = 'custom-llm';
  message = '';
  status: ContactStatus = 'idle';
  errorMessage: string | null = null;
  submittedCount = 0;

  constructor() {
    makeAutoObservable(this);
  }

  get isValid(): boolean {
    return (
      this.name.trim().length >= 2 &&
      EMAIL_PATTERN.test(this.email.trim()) &&
      this.message.trim().length >= 10
    );
  }

  setField<K extends 'name' | 'email' | 'topic' | 'message'>(
    field: K,
    value: ContactStore[K],
  ): void {
    if (field === 'name') this.name = value as string;
    else if (field === 'email') this.email = value as string;
    else if (field === 'topic') this.topic = value as InquiryTopic;
    else this.message = value as string;

    if (this.status === 'error') {
      this.status = 'idle';
      this.errorMessage = null;
    }
  }

  submit(): boolean {
    if (this.name.trim().length < 2) {
      this.status = 'error';
      this.errorMessage = 'Please share your name or organization.';
      return false;
    }
    if (!EMAIL_PATTERN.test(this.email.trim())) {
      this.status = 'error';
      this.errorMessage = 'Please enter a valid email address.';
      return false;
    }
    if (this.message.trim().length < 10) {
      this.status = 'error';
      this.errorMessage = 'Please include a short note (at least 10 characters).';
      return false;
    }

    this.status = 'submitted';
    this.errorMessage = null;
    this.submittedCount += 1;
    this.name = '';
    this.email = '';
    this.message = '';
    return true;
  }

  reset(): void {
    this.status = 'idle';
    this.errorMessage = null;
  }
}
