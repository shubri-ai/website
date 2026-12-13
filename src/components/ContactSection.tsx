import type { FormEvent } from 'react';
import { observer } from 'mobx-react-lite';
import { Mail, Send } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import type { InquiryTopic } from '../stores/ContactStore';

export const ContactSection = observer(function ContactSection() {
  const { contactStore } = useStores();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    contactStore.submit();
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-6 sm:p-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Work With ShubriAI
            </div>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Building a custom SLM, LLM workflow, or AI-native product?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Tell us a little about what you&apos;re exploring—whether it&apos;s a tailored
              language model, mobile AI architecture, or feedback on Chisel 3D.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2" noValidate>
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                Name or Organization
              </label>
              <input
                id="contact-name"
                type="text"
                value={contactStore.name}
                onChange={(e) => contactStore.setField('name', e.target.value)}
                placeholder="Acme Robotics"
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={contactStore.email}
                onChange={(e) => contactStore.setField('email', e.target.value)}
                placeholder="hello@company.com"
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-topic" className="block text-xs font-medium text-slate-300">
                Topic
              </label>
              <select
                id="contact-topic"
                value={contactStore.topic}
                onChange={(e) => contactStore.setField('topic', e.target.value as InquiryTopic)}
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="custom-llm">Custom SLM / LLM Development</option>
                <option value="ai-app">AI-Focused Application</option>
                <option value="chisel3d">Chisel 3D CAD Inquiry</option>
                <option value="other">General Conversation</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                Project Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={contactStore.message}
                onChange={(e) => contactStore.setField('message', e.target.value)}
                placeholder="Share a brief overview of your goals, constraints, or timeline..."
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                {contactStore.status === 'error' && contactStore.errorMessage && (
                  <p role="alert" className="text-xs text-rose-400">
                    {contactStore.errorMessage}
                  </p>
                )}
                {contactStore.status === 'submitted' && (
                  <p role="status" className="text-xs text-emerald-400">
                    Thanks for reaching out—your note has been recorded for the ShubriAI team.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
});
