export class AccessoryService {
  constructor() {
    this.accessoryTable = 'x_epams_accessorie_accessory';
    this.requestTable = 'x_epams_accessorie_request';
  }

  async getAccessories(filters = {}) {
    let query = `?sysparm_display_value=all&sysparm_limit=50`;
    
    if (filters.category) {
      query += `&sysparm_query=category=${filters.category}`;
    }
    if (filters.status) {
      query += `${filters.category ? '^' : '&sysparm_query='}status=${filters.status}`;
    }

    const response = await fetch(`/api/now/table/${this.accessoryTable}${query}`, {
      headers: {
        "Accept": "application/json",
        "X-UserToken": window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch accessories');
    }
    
    const { result } = await response.json();
    return result || [];
  }

  async getAccessory(sysId) {
    const response = await fetch(`/api/now/table/${this.accessoryTable}/${sysId}?sysparm_display_value=all`, {
      headers: {
        "Accept": "application/json",
        "X-UserToken": window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch accessory');
    }
    
    const { result } = await response.json();
    return result;
  }

  async getRequests(filters = {}) {
    let query = `?sysparm_display_value=all&sysparm_limit=50`;
    
    if (filters.state) {
      query += `&sysparm_query=state=${filters.state}`;
    }
    
    const response = await fetch(`/api/now/table/${this.requestTable}${query}`, {
      headers: {
        "Accept": "application/json",
        "X-UserToken": window.g_ck
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch requests');
    }
    
    const { result } = await response.json();
    return result || [];
  }

  async createRequest(data) {
    const response = await fetch(`/api/now/table/${this.requestTable}?sysparm_display_value=all`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-UserToken": window.g_ck
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to create request');
    }
    
    return response.json();
  }

  async updateRequest(sysId, data) {
    const response = await fetch(`/api/now/table/${this.requestTable}/${sysId}?sysparm_display_value=all`, {
      method: "PATCH", 
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "X-UserToken": window.g_ck
      },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to update request');
    }
    
    return response.json();
  }
}