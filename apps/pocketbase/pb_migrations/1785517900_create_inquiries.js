/// <reference path="../database-types.d.ts" />

migrate((app) => {
  let existing = null;
  try {
    existing = app.findCollectionByNameOrId('inquiries');
  } catch (e) {
    existing = null;
  }
  if (existing) return;

  const collection = new Collection({
    name: 'inquiries',
    type: 'base',
    listRule: null,
    viewRule: null,
    createRule: '',
    updateRule: null,
    deleteRule: null,
    fields: [
      { name: 'name', type: 'text', required: true, max: 120 },
      { name: 'email', type: 'email', required: true },
      { name: 'company', type: 'text', required: false, max: 160 },
      { name: 'phone', type: 'text', required: false, max: 60 },
      {
        name: 'division',
        type: 'select',
        required: true,
        maxSelect: 1,
        values: ['Aviation', 'Marine', 'Both'],
      },
      { name: 'part_reference', type: 'text', required: false, max: 200 },
      { name: 'message', type: 'text', required: true, max: 4000 },
      { name: 'created', type: 'autodate', onCreate: true, onUpdate: false },
    ],
  });

  app.save(collection);
}, (app) => {
  try {
    const collection = app.findCollectionByNameOrId('inquiries');
    app.delete(collection);
  } catch (e) {
    // already removed
  }
});
