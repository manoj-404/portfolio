export async function saveContact(db, { name, email, subject, message }) {
  const { data, error } = await db
    .from('contact_messages')
    .insert([{ name, email, subject, message }])
    .select('id, created_at')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return { id: data.id, createdAt: data.created_at };
}

