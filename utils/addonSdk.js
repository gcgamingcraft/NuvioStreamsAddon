/**
 * Lightweight replacement for stremio-addon-sdk.
 * Provides addonBuilder and getRouter without the banned `torrent` transitive dependency.
 */

'use strict';

const express = require('express');

class addonBuilder {
    constructor(manifest) {
        this.manifest = manifest;
        this._handlers = {};
    }

    defineStreamHandler(handler) {
        this._handlers['stream'] = handler;
        return this;
    }

    defineCatalogHandler(handler) {
        this._handlers['catalog'] = handler;
        return this;
    }

    defineMetaHandler(handler) {
        this._handlers['meta'] = handler;
        return this;
    }

    defineSubtitlesHandler(handler) {
        this._handlers['subtitles'] = handler;
        return this;
    }

    getInterface() {
        return {
            manifest: this.manifest,
            get: (resource, type, id, extra) => {
                const handler = this._handlers[resource];
                if (!handler) {
                    return Promise.reject(new Error(`No handler for resource: ${resource}`));
                }
                return handler({ type, id, extra });
            }
        };
    }
}

function getRouter(addonInterface) {
    const router = express.Router();

    router.get('/manifest.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.send(JSON.stringify(addonInterface.manifest));
    });

    router.get('/stream/:type/:id.json', async (req, res) => {
        const { type, id } = req.params;
        try {
            const result = await addonInterface.get('stream', type, id, req.query);
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.send(JSON.stringify(result));
        } catch (err) {
            console.error('[addonSdk] Stream handler error:', err.message);
            res.status(500).json({ streams: [], error: err.message });
        }
    });

    router.get('/catalog/:type/:id.json', async (req, res) => {
        const { type, id } = req.params;
        try {
            const result = await addonInterface.get('catalog', type, id, req.query);
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.send(JSON.stringify(result));
        } catch (err) {
            console.error('[addonSdk] Catalog handler error:', err.message);
            res.status(500).json({ metas: [], error: err.message });
        }
    });

    router.get('/meta/:type/:id.json', async (req, res) => {
        const { type, id } = req.params;
        try {
            const result = await addonInterface.get('meta', type, id, req.query);
            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.send(JSON.stringify(result));
        } catch (err) {
            console.error('[addonSdk] Meta handler error:', err.message);
            res.status(500).json({ meta: null, error: err.message });
        }
    });

    return router;
}

module.exports = { addonBuilder, getRouter };
