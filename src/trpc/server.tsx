import 'server-only';
import { cache } from 'react';
import { appRouter } from './routers/_app';
import { createTRPCContext, createCallerFactory } from './init';

// Create a stable getter for the context
export const getServerContext = cache(createTRPCContext);

// Create a server-side caller
export const createCaller = createCallerFactory(appRouter);
export const caller = createCaller(getServerContext);