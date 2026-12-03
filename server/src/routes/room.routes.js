import express from 'express';
import Room from '../models/room.model.js';
import User from '../models/user.model.js';

const router = express.Router();

/**
 * @router POST /api/rooms/
 * to create a new room
 */

/**
 * @router GET /api/rooms/:roomCode
 * to get room details by room code 
 */

/**
 * @router POST /api/rooms/:roomCode/join
 * to join a room by room code
 */

/**
 * @router GET /api/rooms/:roomCode/messages
 * to get all messages in a room by room code
 */

/**
 * @router DELETE /api/rooms/:roomCode
 * to delete a room by room code
 */

export default router;