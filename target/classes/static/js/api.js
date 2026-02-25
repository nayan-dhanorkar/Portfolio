const API_BASE_URL = '/api';

const api = {
    async getSkills() {
        try {
            const response = await fetch(`${API_BASE_URL}/skills`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching skills:', error);
            return [];
        }
    },

    async getProjects() {
        try {
            const response = await fetch(`${API_BASE_URL}/projects`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching projects:', error);
            return [];
        }
    },

    async sendContact(data) {
        try {
            const response = await fetch(`${API_BASE_URL}/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            if (!response.ok) throw new Error('Network response was not ok');
            return true;
        } catch (error) {
            console.error('Error sending contact:', error);
            return false;
        }
    },

    // Showcase API
    async getShowcases() {
        try {
            const response = await fetch(`${API_BASE_URL}/public/showcase`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching showcases:', error);
            return [];
        }
    },

    async addShowcase(data, token) {
        const response = await fetch(`${API_BASE_URL}/admin/showcase`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });
        return response;
    },

    async deleteShowcase(id, token) {
        const response = await fetch(`${API_BASE_URL}/admin/showcase/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response;
    }
};
