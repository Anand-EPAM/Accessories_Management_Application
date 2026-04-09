import '@servicenow/sdk/global'
import { Record } from '@servicenow/sdk/core'

// Sample accessory data
export const sample_accessory_1 = Record({
    $id: Now.ID['accessory_1'],
    table: 'x_epams_accessorie_accessory',
    data: {
        name: 'Wireless Mouse',
        description: 'Ergonomic wireless optical mouse with 2.4GHz connectivity',
        purpose: 'Provides precise cursor control for desktop and laptop computers without the constraint of wires',
        how_it_works: 'Uses optical sensor technology to track movement and transmits signals wirelessly via USB receiver',
        category: 'electronics',
        manufacturer: 'Logitech',
        model_number: 'M705',
        price: 49.99,
        total_quantity: 25,
        available_quantity: 20,
        status: 'active',
        requires_approval: false,
        location: 'IT Storage Room A-12'
    }
})

export const sample_accessory_2 = Record({
    $id: Now.ID['accessory_2'],
    table: 'x_epams_accessorie_accessory',
    data: {
        name: 'USB-C Docking Station',
        description: 'Multi-port docking station with USB-C connectivity for laptops',
        purpose: 'Expands laptop connectivity to support multiple monitors, USB devices, and network connections',
        how_it_works: 'Single USB-C connection provides power delivery and data transfer to multiple ports including HDMI, USB-A, Ethernet, and SD card slots',
        category: 'electronics',
        manufacturer: 'Dell',
        model_number: 'WD19S',
        price: 199.99,
        total_quantity: 15,
        available_quantity: 12,
        status: 'active',
        requires_approval: true,
        location: 'IT Storage Room B-05'
    }
})

export const sample_accessory_3 = Record({
    $id: Now.ID['accessory_3'],
    table: 'x_epams_accessorie_accessory',
    data: {
        name: 'Laptop Stand',
        description: 'Adjustable aluminum laptop stand for improved ergonomics',
        purpose: 'Elevates laptop screen to reduce neck strain and improve posture during extended use',
        how_it_works: 'Adjustable height mechanism allows positioning laptop screen at optimal viewing angle while providing ventilation underneath',
        category: 'office_supplies',
        manufacturer: 'Rain Design',
        model_number: 'mStand360',
        price: 79.99,
        total_quantity: 30,
        available_quantity: 25,
        status: 'active',
        requires_approval: false,
        location: 'IT Storage Room A-15'
    }
})

export const sample_accessory_4 = Record({
    $id: Now.ID['accessory_4'],
    table: 'x_epams_accessorie_accessory',
    data: {
        name: 'Noise-Canceling Headphones',
        description: 'Professional over-ear headphones with active noise cancellation',
        purpose: 'Provides clear audio communication and reduces background noise for better focus during calls and meetings',
        how_it_works: 'Active noise cancellation uses microphones to detect ambient sounds and generates opposite sound waves to cancel them out',
        category: 'electronics',
        manufacturer: 'Sony',
        model_number: 'WH-1000XM4',
        price: 349.99,
        total_quantity: 10,
        available_quantity: 8,
        status: 'active',
        requires_approval: true,
        location: 'IT Storage Room C-03'
    }
})

export const sample_accessory_5 = Record({
    $id: Now.ID['accessory_5'],
    table: 'x_epams_accessorie_accessory',
    data: {
        name: 'Mechanical Keyboard',
        description: 'Full-size mechanical keyboard with RGB backlighting',
        purpose: 'Provides tactile typing experience with improved accuracy and durability for heavy typing tasks',
        how_it_works: 'Uses individual mechanical switches under each key that provide tactile feedback and audible clicks when pressed',
        category: 'electronics',
        manufacturer: 'Corsair',
        model_number: 'K95 RGB',
        price: 169.99,
        total_quantity: 20,
        available_quantity: 15,
        status: 'active',
        requires_approval: false,
        location: 'IT Storage Room A-18'
    }
})