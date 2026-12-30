import express from 'express';
import { createRoom, joinRoom, deleteRoom, getRoom, getMyHostedRooms } from '../controllers/room.controller.js';
import { authenticateHost, authenticateUser } from '../middlewares/auth.middleware.js';
const router = express.Router();

/**
 * @router POST /api/rooms/
 * to create a new room
 */
router.post('/', authenticateUser, createRoom);

/**
 * @route GET /api/rooms/my-hosted
 * @description Get all active rooms hosted by the authenticated user
 */

router.get("/my-hosted", authenticateUser, getMyHostedRooms);

/**
 * @router GET /api/rooms/:roomCode
 * to get room details by room code 
 */

router.get('/:roomCode', authenticateUser, getRoom);

/**
 * @router POST /api/rooms/:roomCode/join
 * to join a room by room code
 */

router.post('/:roomCode/join', authenticateUser, joinRoom); 

/**
 * @router GET /api/rooms/:roomCode/messages
 * to get all messages in a room by room code
 */


/**
 * @router DELETE /api/rooms/:roomCode
 * to delete a room by room code
 */

router.delete('/:roomCode', authenticateUser, authenticateHost, deleteRoom);

export default router;