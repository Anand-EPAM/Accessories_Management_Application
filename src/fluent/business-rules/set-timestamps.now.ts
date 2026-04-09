import '@servicenow/sdk/global'
import { BusinessRule } from '@servicenow/sdk/core'
import { setApprovalTimestamp } from '../../server/request-utils.js'

// Business rule to set approval and fulfillment timestamps
export const setTimestampsOnStateChange = BusinessRule({
    $id: Now.ID['br_set_timestamps'],
    name: 'Set Timestamps on State Change',
    table: 'x_epams_accessorie_request',
    when: 'before',
    action: ['update'],
    script: setApprovalTimestamp,
    active: true,
    order: 100,
    description: 'Sets approval and fulfillment timestamps when request state changes'
})