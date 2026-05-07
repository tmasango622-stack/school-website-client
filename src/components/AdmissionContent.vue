<script setup lang="ts">
/*
 AdmissionContent.vue
 - Renders the actual content panels for admissions (apply/process/tuition/faq).
 - A keyed wrapper inside a single <transition> is used so Vue can animate panel
   changes safely (Vue requires exactly one root child for <transition>).
 - After the enter transition completes we call `scrollToActiveTabSection()` to
   scroll the heading into view. Sections use `scroll-mt-*` classes to offset the
   fixed navbar; adjust those values if you modify the navbar height.
*/
import { nextTick } from 'vue';

type TabKey = 'apply' | 'process' | 'tuition' | 'faq';
const props = defineProps<{ activeTab: TabKey }>();

const scrollToActiveTabSection = async () => {
  await nextTick();
  const section = document.getElementById(props.activeTab);
  if (!section) return;
  // Prefer scrolling to the section heading if present so the H2/H3 is visible
  // immediately under the fixed navbar. Sections also include `scroll-mt-*`.
  const heading = section.querySelector('h2, h3, h4, h5, h6');
  const target = heading ?? section;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
</script>

<template>
  <!-- Admission Content -->
  <section class="bg-offwhite py-16 sm:py-20">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <!-- Transition wraps a single keyed root element to animate active panel changes -->
      <transition name="fade-slide" mode="out-in" @after-enter="scrollToActiveTabSection">
        <div :key="props.activeTab">
          <div v-if="props.activeTab === 'apply'" id="apply"
            class="scroll-mt-24 rounded-4xl border border-lightgray bg-white p-8 shadow-lg shadow-slate-200/40">
            <div class="rounded-[1.75rem] border border-slate-200/70 bg-slate-50 p-6 sm:p-8 mb-5">
              <h4 class="scroll-mt-28 text-xl font-semibold text-slate-900">Before You Begin</h4>
              <p class="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Please prepare the following documents: birth certificate, previous school records for transfer
                students,
                and transcripts.
              </p>
            </div>

            <form class="space-y-10" id="applicationForm">
              <div class="space-y-8 rounded-3xl border border-lightgray bg-white p-6 sm:p-8">
                <div class="flex items-center gap-3 text-slate-900">
                  <div class="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-white font-bold">1
                  </div>
                  <h3 class="text-xl font-semibold">Student Information</h3>
                </div>
                <div class="grid gap-4 md:grid-cols-2">
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">First Name <span class="text-accent">*</span></span>
                    <input type="text" required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </label>
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Last Name <span class="text-accent">*</span></span>
                    <input type="text" required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </label>
                </div>

                <div class="grid gap-4 md:grid-cols-2">
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Date of Birth <span class="text-accent">*</span></span>
                    <input type="date" required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </label>
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Gender <span class="text-accent">*</span></span>
                    <select required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Select</option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </label>
                </div>

                <div class="grid gap-4 md:grid-cols-2">
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Grade Applying For</span>
                    <select required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Select Grade</option>
                      <option>Form 1</option>
                      <option>Form 2</option>
                      <option>Form 3</option>
                      <option>Form 4</option>
                      <option>Form 5</option>
                      <option>Form 6</option>
                    </select>
                  </label>
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Academic Term <span class="text-accent">*</span></span>
                    <select required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option>First Term</option>
                      <option>Second Term</option>
                      <option>Third Term</option>
                    </select>
                  </label>
                </div>
              </div>

              <div class="space-y-8 rounded-3xl border border-lightgray bg-white p-6 sm:p-8">
                <div class="flex items-center gap-3 text-slate-900">
                  <div class="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-white font-bold">2
                  </div>
                  <h3 class="text-xl font-semibold">Parent/Guardian Information</h3>
                </div>
                <div class="grid gap-4 md:grid-cols-2">
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Parent/Guardian Name</span>
                    <input type="text" required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </label>
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Relationship <span class="text-accent">*</span></span>
                    <select required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                      <option value="">Select</option>
                      <option>Mother</option>
                      <option>Father</option>
                      <option>Legal Guardian</option>
                    </select>
                  </label>
                </div>
                <div class="grid gap-4 md:grid-cols-2">
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Email (optional)</span>
                    <input type="email"
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </label>
                  <label class="block text-sm text-slate-700">
                    <span class="font-medium">Phone <span class="text-accent">*</span></span>
                    <input type="tel" required
                      class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                  </label>
                </div>
                <label class="block text-sm text-slate-700">
                  <span class="font-medium">Address <span class="text-accent">*</span></span>
                  <textarea rows="3" required
                    class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"></textarea>
                </label>
              </div>

              <div class="space-y-8 rounded-3xl border border-lightgray bg-white p-6 sm:p-8">
                <div class="flex items-center gap-3 text-slate-900">
                  <div class="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-white font-bold">3
                  </div>
                  <h3 class="text-xl font-semibold">Additional Information</h3>
                </div>
                <label class="block text-sm text-slate-700">
                  <span class="font-medium">Previous School (if applicable)</span>
                  <input type="text"
                    class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" />
                </label>
                <label class="block text-sm text-slate-700">
                  <span class="font-medium">Does the student have any special needs or requirements?</span>
                  <textarea rows="3"
                    class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"></textarea>
                </label>
                <label class="block text-sm text-slate-700">
                  <span class="font-medium">How did you hear about us? <span class="text-accent">*</span></span>
                  <select
                    class="mt-2 w-full rounded-2xl border border-lightgray bg-offwhite px-4 py-3 text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20">
                    <option value="">Please select</option>
                    <option>Search Engine</option>
                    <option>Social Media</option>
                    <option>Friend/Family Referral</option>
                    <option>School Fair/Event</option>
                    <option>Advertisement</option>
                    <option>Other</option>
                  </select>
                </label>
                <div class="flex items-start gap-3">
                  <input id="accept-terms" type="checkbox"
                    class="mt-1 h-4 w-4 rounded border-lightgray text-accent focus:ring-accent" />
                  <label for="accept-terms" class="text-sm leading-6 text-slate-700">
                    By clicking submit you are confirming the <a href="#"
                      class="text-accent hover:text-accentDark">Terms
                      of
                      Use</a> and <a href="#" class="text-accent hover:text-accentDark">Privacy Policy</a>.
                  </label>
                </div>
              </div>

              <div class="text-center">
                <button type="submit"
                  class="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/20 transition hover:bg-accentDark">
                  Submit <span class="ml-2">→</span>
                </button>
                <p class="mt-6 text-sm text-slate-500">
                  By clicking submit you are confirming that all child and parent/guardian information is true. If
                  otherwise, complications will arise and affect admission.
                </p>
                <p class="mt-4 text-sm text-slate-500">
                  Your information is secure and never shared with third parties.
                </p>
              </div>
            </form>
          </div>

          <div v-else-if="props.activeTab === 'process'" id="process"
            class="scroll-mt-24 rounded-4xl border border-lightgray bg-white p-8 shadow-lg shadow-slate-200/40">
            <div class="mx-auto max-w-3xl text-center mb-10">
              <h2 class="scroll-mt-28 text-3xl font-semibold text-slate-900">Admission Process</h2>
              <p class="mt-4 text-base leading-7 text-slate-600">Our straightforward 4-step process ensures we find the
                right fit for your family and our school community.</p>
            </div>
            <div class="grid gap-6 md:grid-cols-2">
              <div class="rounded-3xl border border-lightgray bg-slate-50 p-6">
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-bold">1
                </div>
                <h4 class="mt-5 text-lg font-semibold text-slate-900">Submit Application</h4>
                <p class="mt-3 text-sm leading-7 text-slate-600">Complete online form or visit and complete step 2 at
                  school.</p>
              </div>
              <div class="rounded-3xl border border-lightgray bg-slate-50 p-6">
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-bold">2
                </div>
                <h4 class="mt-5 text-lg font-semibold text-slate-900">Document Submission</h4>
                <p class="mt-3 text-sm leading-7 text-slate-600">Submit child documents at school premises, including
                  birth
                  certificate, transfer letter, report card, and transcript.</p>
              </div>
              <div class="rounded-3xl border border-lightgray bg-slate-50 p-6">
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-bold">3
                </div>
                <h4 class="mt-5 text-lg font-semibold text-slate-900">Assessment</h4>
                <p class="mt-3 text-sm leading-7 text-slate-600">Eligibility assessment is based on received documents.
                </p>
              </div>
              <div class="rounded-3xl border border-lightgray bg-slate-50 p-6">
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white font-bold">4
                </div>
                <h4 class="mt-5 text-lg font-semibold text-slate-900">Decision & Enrollment</h4>
                <p class="mt-3 text-sm leading-7 text-slate-600">Receive final enrollment decision within 2-3 business
                  days.
                </p>
              </div>
            </div>
          </div>

          <div v-else-if="props.activeTab === 'tuition'" id="tuition"
            class="scroll-mt-24 rounded-4xl border border-lightgray bg-white p-8 shadow-lg shadow-slate-200/40">
            <div class="mx-auto max-w-3xl text-center mb-10">
              <h2 class="scroll-mt-28 text-3xl font-semibold text-slate-900">Tuition & Fees</h2>
              <p class="mt-4 text-base leading-7 text-slate-600">Transparent pricing with flexible payment plans.</p>
            </div>
            <div class="overflow-x-auto rounded-3xl border border-lightgray bg-slate-50">
              <table class="w-full min-w-150 border-collapse text-left text-sm text-slate-700">
                <thead class="bg-slate-100 text-slate-900">
                  <tr>
                    <th class="px-5 py-4 font-semibold">Level</th>
                    <th class="px-5 py-4 font-semibold">Class</th>
                    <th class="px-5 py-4 font-semibold">Term Tuition</th>
                    <th class="px-5 py-4 font-semibold">Term Levy</th>
                    <th class="px-5 py-4 font-semibold">Term Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="border-t border-slate-200">
                    <td class="px-5 py-4">O&apos;level</td>
                    <td class="px-5 py-4">All classes</td>
                    <td class="px-5 py-4">$20</td>
                    <td class="px-5 py-4">$40</td>
                    <td class="px-5 py-4 font-semibold">$60</td>
                  </tr>
                  <tr class="border-t border-slate-200 bg-slate-50">
                    <td class="px-5 py-4">A&apos;level</td>
                    <td class="px-5 py-4">Arts</td>
                    <td class="px-5 py-4">$20</td>
                    <td class="px-5 py-4">$75</td>
                    <td class="px-5 py-4 font-semibold">$95</td>
                  </tr>
                  <tr class="border-t border-slate-200">
                    <td class="px-5 py-4">A&apos;level</td>
                    <td class="px-5 py-4">Commercials</td>
                    <td class="px-5 py-4">$20</td>
                    <td class="px-5 py-4">$85</td>
                    <td class="px-5 py-4 font-semibold">$105</td>
                  </tr>
                  <tr class="border-t border-slate-200 bg-slate-50">
                    <td class="px-5 py-4">A&apos;level</td>
                    <td class="px-5 py-4">Sciences</td>
                    <td class="px-5 py-4">$20</td>
                    <td class="px-5 py-4">$95</td>
                    <td class="px-5 py-4 font-semibold">$115</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div v-else id="faq"
            class="scroll-mt-24 rounded-4xl border border-lightgray bg-white p-8 shadow-lg shadow-slate-200/40">
            <div class="mx-auto max-w-3xl">
              <h2 class="scroll-mt-28 text-3xl font-semibold text-slate-900">Frequently Asked Questions</h2>

              <div class="mt-8 space-y-4">
                <details class="group rounded-3xl border border-lightgray bg-slate-50 p-5">
                  <summary
                    class="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold text-slate-900">
                    <span>Do you offer Shona and Ndebele?</span>
                    <span class="text-slate-500 transition group-open:rotate-180">▾</span>
                  </summary>
                  <p class="mt-4 text-sm leading-7 text-slate-600">Yes, we offer both Ndebele and Shona based on student
                    preference.</p>
                </details>
                <details class="group rounded-3xl border border-lightgray bg-slate-50 p-5">
                  <summary
                    class="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold text-slate-900">
                    <span>What are your school hours?</span>
                    <span class="text-slate-500 transition group-open:rotate-180">▾</span>
                  </summary>
                  <p class="mt-4 text-sm leading-7 text-slate-600">School runs from 07:45 AM to 3:00 PM for classes.</p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </section>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(14px);
}

.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>
