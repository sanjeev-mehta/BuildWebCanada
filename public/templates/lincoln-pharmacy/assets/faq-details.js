/* Clear, compact FAQ copy for the compiled preview. */
(() => {
  const faqs = [
    {
      question: 'How do I request a prescription refill or transfer?',
      answer: 'Choose <a href="#services">Refill prescription</a> or <a href="#services">Transfer prescription</a> on this page to begin. Have your prescription label or current pharmacy details ready; the pharmacy team will confirm the next steps with you.'
    },
    {
      question: 'How do I request an appointment?',
      answer: 'Select <a href="#top" data-appointment-link>Ask about doctor visits</a> to complete an appointment request. Include your preferred time and the reason for your visit; the form prepares an email to the pharmacy team for follow-up.'
    },
    {
      question: 'What should I bring to a travel health consultation?',
      answer: 'Bring your travel itinerary, immunization record if available, current medication list, and any allergy information. This helps the clinician discuss travel-health options that suit your trip.'
    },
    {
      question: 'Where are you located and when are you open?',
      answer: 'We are at <a href="https://www.google.com/maps/search/?api=1&amp;query=3030+Lincoln+Avenue+Coquitlam+BC" target="_blank" rel="noopener">137–3030 Lincoln Avenue, Coquitlam, BC V3B 6B4</a>. Regular hours are Monday–Friday, 9:30 AM–5:30 PM; Saturday and Sunday, closed.'
    }
  ];

  const mount = () => {
    const faq = document.getElementById('faq');
    if (!faq || faq.dataset.enhancedFaqs) return;
    const items = [...faq.querySelectorAll('details')];
    if (!items.length) return;

    items.slice(faqs.length).forEach((item) => item.remove());
    items.slice(0, faqs.length).forEach((item, index) => {
      const copy = faqs[index];
      const summary = item.querySelector('summary');
      if (summary) summary.textContent = copy.question;
      let answer = item.querySelector('p');
      if (!answer) {
        answer = document.createElement('p');
        item.append(answer);
      }
      answer.innerHTML = copy.answer;
    });

    faq.addEventListener('click', (event) => {
      const link = event.target.closest('[data-appointment-link]');
      if (!link) return;
      event.preventDefault();
      const trigger = [...document.querySelectorAll('button')]
        .find((button) => /ask about doctor visits/i.test(button.textContent));
      if (trigger) trigger.click();
    });
    faq.dataset.enhancedFaqs = 'true';
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
