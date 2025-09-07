import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  try {
    const data = await readContacts();

    data.splice(0, data.length);

    await writeContacts(data);
    console.log('All contacts removed ✅');
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
};

removeAllContacts();
