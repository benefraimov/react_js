import { target_server } from "./endPoint";

// GET - get all items
export const fetchItems = async () => (await fetch(`${target_server}/api/items`)).json();

// POST - create new item
export const createItem = async (data) => {
  const res = await fetch(`${target_server}/api/items`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
  // res.ok == false, !false = true
  if (!res.ok) throw new Error('Create failed');
  return res.json();
};

// PUT - update item by id
export const updateItem = async (id, data) => {
  const res = await fetch(`${target_server}/api/items/${id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
};

// DELETE - erase item by id
export const deleteItem = async (id) => {
  const res = await fetch(`${target_server}/api/items/${id}`,
    {
      method: 'DELETE'
    });
  if (!res.ok) throw new Error('Delete failed');
};
