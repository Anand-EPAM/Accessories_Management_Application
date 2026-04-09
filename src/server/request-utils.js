import { gs } from '@servicenow/glide'
import { GlideRecord } from '@servicenow/glide'

export function autoGenerateRequestNumber(current) {
    // Only set number if it's empty and this is an insert
    if (!current.number.nil() || current.operation() !== 'insert') {
        return;
    }
    
    // The auto-number configuration in the table will handle this
    // This function is just a placeholder for additional number generation logic if needed
}

export function setApprovalTimestamp(current, previous) {
    const currentState = current.getValue('state');
    const previousState = previous ? previous.getValue('state') : '';
    
    // Set approval timestamp when state changes to approved
    if (currentState === 'approved' && previousState !== 'approved') {
        current.setValue('approved_on', gs.nowDateTime());
        current.setValue('approved_by', gs.getUserID());
    }
    
    // Set fulfilled timestamp when state changes to fulfilled
    if (currentState === 'fulfilled' && previousState !== 'fulfilled') {
        current.setValue('fulfilled_on', gs.nowDateTime());
    }
}

export function validateQuantityAvailability(current) {
    const accessoryId = current.getValue('accessory');
    const quantityRequested = parseInt(current.getValue('quantity_requested'), 10);
    
    if (!accessoryId || !quantityRequested) {
        return true; // Let other validations handle empty values
    }
    
    // Check if requested quantity is available
    const accessoryRecord = new GlideRecord('x_epams_accessorie_accessory');
    if (accessoryRecord.get(accessoryId)) {
        const availableQuantity = parseInt(accessoryRecord.getValue('available_quantity'), 10);
        
        if (quantityRequested > availableQuantity) {
            gs.addErrorMessage('Requested quantity (' + quantityRequested + ') exceeds available quantity (' + availableQuantity + ')');
            current.setAbortAction(true);
            return false;
        }
    }
    
    return true;
}