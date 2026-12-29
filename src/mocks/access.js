export const PERMISSIONS = [
  { id: 'testset:review', description: 'Mark test questions OK, edit or reject them' },
  { id: 'experiments:read', description: 'Experiments module' },
  { id: 'users:manage', description: 'Administration module: users and roles' },
]

export const ROLES = [
  { id: 'admin', label: 'Administrator', permissions: ['testset:review', 'experiments:read', 'users:manage'] },
  { id: 'manager', label: 'Manager', permissions: ['testset:review', 'experiments:read'] },
  { id: 'user', label: 'Regular User', permissions: [] },
]

export const findRole = (id) => ROLES.find((r) => r.id === id)

export function publicUser({ id, email, name, affiliation, topic, role }) {
  const { label, permissions } = findRole(role)
  return { id, email, name, affiliation, topic, role, roleLabel: label, permissions }
}
