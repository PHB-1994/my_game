// lib/apiService.js
export const GameAPI = {
    getScores: async () => {
        try {
            const res = await fetch('/api/scores', {
                cache: 'no-store',
            });
            if(!res.ok) throw new Error(res.statusText);
            return await res.json();

        } catch(e) {
            console.error('점수 불러오기 에러: ', e);
            return [];
        }
    },
    saveScore: async (name, attempts) => {
        try {
            const res = await fetch('/api/scores', {
                method: 'POST',
                headers: {
                    'Content-Type':'application/json',
                },
                body: JSON.stringify({name, attempts}),
            });
            if(!res.ok) throw new Error(res.statusText);
            return true;

        } catch(e) {
            console.error('점수 저장 에러 : ', e);
            return false;
        }
    }
}