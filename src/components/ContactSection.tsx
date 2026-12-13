import { useCallback, type FormEvent } from 'react';
import { observer } from 'mobx-react-lite';
import { Mail, Send } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import type { InquiryTopic } from '../stores/ContactStore';
import {
  Button,
  Container,
  GlassCard,
  IconContainer,
  RevealOnScroll,
  SelectField,
  TextArea,
  TextInput,
} from '../design-system';

export const ContactSection = observer(function ContactSection() {
  const { contactStore } = useStores();

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      contactStore.submit();
    },
    [contactStore],
  );

  return (
    <section id="contact" className="scroll-mt-28 py-16 sm:py-24">
      <Container size="narrow">
        <RevealOnScroll>
          <GlassCard className="sm:p-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <IconContainer size="md" tone="cyan">
                <Mail className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
              </IconContainer>
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#22E5FF]">
                  Work With ShubriAI
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Building a custom SLM, LLM workflow, or AI-native product?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  Tell us a little about what you&apos;re exploring—whether it&apos;s a tailored
                  language model, mobile AI architecture, or feedback on Chisel 3D.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2"
              noValidate
            >
              <TextInput
                id="contact-name"
                label="Name or Organization"
                type="text"
                value={contactStore.name}
                onChange={(e) => contactStore.setField('name', e.target.value)}
                placeholder="Acme Robotics"
              />

              <TextInput
                id="contact-email"
                label="Email Address"
                type="email"
                value={contactStore.email}
                onChange={(e) => contactStore.setField('email', e.target.value)}
                placeholder="hello@company.com"
              />

              <div className="sm:col-span-2">
                <SelectField
                  id="contact-topic"
                  label="Topic"
                  value={contactStore.topic}
                  onChange={(e) => contactStore.setField('topic', e.target.value as InquiryTopic)}
                >
                  <option value="custom-llm">Custom SLM / LLM Development</option>
                  <option value="ai-app">AI-Focused Application</option>
                  <option value="chisel3d">Chisel 3D CAD Inquiry</option>
                  <option value="other">General Conversation</option>
                </SelectField>
              </div>

              <div className="sm:col-span-2">
                <TextArea
                  id="contact-message"
                  label="Project Details"
                  rows={4}
                  value={contactStore.message}
                  onChange={(e) => contactStore.setField('message', e.target.value)}
                  placeholder="Share a brief overview of your goals, constraints, or timeline..."
                />
              </div>

              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  {contactStore.status === 'error' && contactStore.errorMessage && (
                    <p role="alert" className="text-xs text-[#FFB4AB]">
                      {contactStore.errorMessage}
                    </p>
                  )}
                  {contactStore.status === 'submitted' && (
                    <p role="status" className="text-xs text-emerald-400">
                      Thanks for reaching out—your note has been recorded for the ShubriAI team.
                    </p>
                  )}
                </div>

                <Button type="submit" variant="primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </Button>
              </div>
            </form>
          </GlassCard>
        </RevealOnScroll>
      </Container>
    </section>
  );
});
