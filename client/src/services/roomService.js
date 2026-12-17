export const createRoom = async (api, roomData) => {
  return api.post("/rooms", roomData);
};

export const joinRoom = async (api, roomCode) => {
  return api.post(`/rooms/${encodeURIComponent(roomCode)}/join`);
};

export const getRoom = async (api, roomCode) => {
  return api.get(`/rooms/${encodeURIComponent(roomCode)}`)
}
