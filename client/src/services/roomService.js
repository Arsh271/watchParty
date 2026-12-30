export const createRoom = async (api, roomData) => {
  return api.post("/rooms", roomData);
};

export const joinRoom = async (api, roomCode) => {
  return api.post(`/rooms/${encodeURIComponent(roomCode)}/join`);
};

export const getRoom = async (api, roomCode) => {
  return api.get(`/rooms/${encodeURIComponent(roomCode)}`)
}

export const getMyHostedRooms = async (api) => {
  return api.get('/rooms/my-hosted')
}

export const deleteRoom = async (api, roomCode) => {
  return api.delete(`/rooms/${encodeURIComponent(roomCode)}`)
}
