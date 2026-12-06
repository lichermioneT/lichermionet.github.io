'use strict';

const { randomUUID } = require('node:crypto');

hexo.extend.tag.register('new_post_permalink', () => `posts/${randomUUID()}/`);
