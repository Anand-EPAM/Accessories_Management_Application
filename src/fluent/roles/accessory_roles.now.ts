import '@servicenow/sdk/global'
import { Role } from '@servicenow/sdk/core'

// Role for users who can request accessories
export const accessory_user = Role({
    name: 'x_epams_accessorie.user',
    description: 'Allows users to request accessories and view their own requests',
    can_delegate: true,
    grantable: true
})

// Role for users who can approve accessory requests
export const accessory_approver = Role({
    name: 'x_epams_accessorie.approver', 
    description: 'Allows users to approve or reject accessory requests',
    contains_roles: [accessory_user],
    can_delegate: true,
    grantable: true
})

// Role for administrators who can manage the accessory catalog
export const accessory_admin = Role({
    name: 'x_epams_accessorie.admin',
    description: 'Full administrative access to manage accessories catalog and all requests',
    contains_roles: [accessory_approver],
    can_delegate: true,
    grantable: true,
    scoped_admin: true
})