import express from 'express';
import { createLink,getLinks } from '../controllers/link.controllers.js';

const linkRouter = express.Router();

linkRouter.post('/links', createLink);
linkRouter.get('/links/:userId', getLinks);

export default linkRouter;