import '@servicenow/sdk/global'
import { Table, StringColumn, ChoiceColumn, BooleanColumn, IntegerColumn, DecimalColumn } from '@servicenow/sdk/core'

// Main accessory catalog table
export const x_epams_accessorie_accessory = Table({
    name: 'x_epams_accessorie_accessory',
    label: 'Accessory',
    schema: {
        name: StringColumn({
            label: 'Accessory Name',
            maxLength: 100,
            mandatory: true
        }),
        description: StringColumn({
            label: 'Description',
            maxLength: 1000,
            mandatory: true
        }),
        purpose: StringColumn({
            label: 'Purpose/What it is for',
            maxLength: 500
        }),
        how_it_works: StringColumn({
            label: 'How it works',
            maxLength: 1000
        }),
        category: ChoiceColumn({
            label: 'Category',
            choices: {
                electronics: { label: 'Electronics', sequence: 0 },
                tools: { label: 'Tools', sequence: 1 },
                office_supplies: { label: 'Office Supplies', sequence: 2 },
                hardware: { label: 'Hardware', sequence: 3 },
                software: { label: 'Software', sequence: 4 },
                other: { label: 'Other', sequence: 5 }
            },
            dropdown: 'dropdown_with_none'
        }),
        manufacturer: StringColumn({
            label: 'Manufacturer',
            maxLength: 100
        }),
        model_number: StringColumn({
            label: 'Model Number',
            maxLength: 50
        }),
        price: DecimalColumn({
            label: 'Price'
        }),
        total_quantity: IntegerColumn({
            label: 'Total Quantity',
            default: '0'
        }),
        available_quantity: IntegerColumn({
            label: 'Available Quantity',
            default: '0'
        }),
        status: ChoiceColumn({
            label: 'Status',
            choices: {
                active: { label: 'Active', sequence: 0 },
                inactive: { label: 'Inactive', sequence: 1 },
                discontinued: { label: 'Discontinued', sequence: 2 }
            },
            dropdown: 'dropdown_with_none',
            default: 'active'
        }),
        requires_approval: BooleanColumn({
            label: 'Requires Approval',
            default: 'false'
        }),
        location: StringColumn({
            label: 'Storage Location',
            maxLength: 100
        })
    },
    extensible: true,
    allow_web_service_access: true,
    accessible_from: 'public',
    actions: ['create', 'read', 'update', 'delete'],
    display: 'name'
})