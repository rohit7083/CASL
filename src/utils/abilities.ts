import { AbilityBuilder, Ability } from '@casl/ability';
import { Role } from '../types';

export type Actions = 'read' | 'manage';
export type Subjects = 'Dashboard' | 'Users' | 'Reports' | 'Settings' | 'Analytics' | 'Billing' | 'Audit' | 'Support' | 'Profile' | 'Admin';

export type AppAbility = Ability<[Actions, Subjects]>;

export const defineAbilityFor = (role: Role): AppAbility => {
  const { can, build } = new AbilityBuilder<AppAbility>(Ability);

  switch (role) {
    case 'admin':
      can('manage', 'Dashboard');
      can('manage', 'Users');
      can('manage', 'Reports');
      can('manage', 'Settings');
      can('manage', 'Analytics');
      can('manage', 'Billing');
      can('manage', 'Audit');
      can('manage', 'Support');
      can('manage', 'Profile');
      can('manage', 'Admin');
      break;

    case 'manager':
      can('read', 'Dashboard');
      can('manage', 'Users');
      can('read', 'Reports');
      can('read', 'Analytics');
      can('read', 'Profile');
      break;

    case 'user':
      can('read', 'Dashboard');
      can('read', 'Profile');
      break;
  }

  return build();
};