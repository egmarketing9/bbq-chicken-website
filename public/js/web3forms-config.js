/* =====================================================
   BB.Q Chicken East Malaysia – Web3Forms settings
   -----------------------------------------------------
   Every contact form message is saved in Firestore AND emailed
   to our staff inbox through Web3Forms (a form-to-email service).
   See js/contact.js (sendEmailCopy) and MAINTENANCE.md → 5.

   - This access key is PUBLIC BY DESIGN: Web3Forms keys are made
     to be used in website code. It can only send form messages to
     our own inbox; it cannot read anything or change settings.
   - The recipient address is NOT set here. It is chosen in the
     Web3Forms dashboard (currently nigelgkt@egmcorporate.com).
   - To use a different key, change it here only.
   ===================================================== */

export const WEB3FORMS_ACCESS_KEY = '4d2af3d4-6048-42d5-8f34-7e1f82c08dba';
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
