import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, ReferenceColumn, IntegerColumn, DateTimeColumn } from '@servicenow/sdk/core'

// Accessory request table
export const x_epams_accessorie_request = Table({
    name: 'x_epams_accessorie_request',
    label: 'Accessory Request',
    schema: {
        number: StringColumn({
            label: 'Request Number',
            maxLength: 40,
            read_only: true
        }),
        requested_by: ReferenceColumn({
            label: 'Requested By',
            referenceTable: 'sys_user',
            mandatory: true
        }),
        accessory: ReferenceColumn({
            label: 'Accessory',
            referenceTable: 'x_epams_accessorie_accessory',
            mandatory: true
        }),
        quantity_requested: IntegerColumn({
            label: 'Quantity Requested',
            default: '1',
            mandatory: true
        }),
        business_justification: StringColumn({
            label: 'Business Justification',
            maxLength: 1000,
            mandatory: true
        }),
        urgency: ChoiceColumn({
            label: 'Urgency',
            choices: {
                low: { label: 'Low', sequence: 0 },
                medium: { label: 'Medium', sequence: 1 },
                high: { label: 'High', sequence: 2 },
                critical: { label: 'Critical', sequence: 3 }
            },
            dropdown: 'dropdown_with_none',
            default: 'medium'
        }),
        state: ChoiceColumn({
            label: 'State',
            choices: {
                draft: { label: 'Draft', sequence: 0 },
                submitted: { label: 'Submitted', sequence: 1 },
                pending_approval: { label: 'Pending Approval', sequence: 2 },
                approved: { label: 'Approved', sequence: 3 },
                rejected: { label: 'Rejected', sequence: 4 },
                fulfilled: { label: 'Fulfilled', sequence: 5 },
                cancelled: { label: 'Cancelled', sequence: 6 }
            },
            dropdown: 'dropdown_with_none',
            default: 'draft'
        }),
        approved_by: ReferenceColumn({
            label: 'Approved By',
            referenceTable: 'sys_user'
        }),
        approved_on: DateTimeColumn({
            label: 'Approved On'
        }),
        rejected_reason: StringColumn({
            label: 'Rejection Reason',
            maxLength: 500
        }),
        fulfilled_on: DateTimeColumn({
            label: 'Fulfilled On'
        }),
        comments: StringColumn({
            label: 'Comments',
            maxLength: 1000
        })
    },
    auto_number: {
        prefix: 'REQ',
        number: 1000,
        number_of_digits: 7
    },
    extensible: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    actions: ['create', 'read', 'update', 'delete'],
    display: 'number'
})