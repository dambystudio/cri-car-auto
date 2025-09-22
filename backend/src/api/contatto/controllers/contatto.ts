/**
 * contatto controller
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::contatto.contatto', ({ strapi }) => ({
  async create(ctx) {
    const { data } = ctx.request.body;

    // Add server timestamp and set default values
    const contactData = {
      ...data,
      read: false,
      replied: false,
    };

    const entity = await strapi.entityService.create('api::contatto.contatto', {
      data: contactData,
      populate: {
        carId: true,
      },
    });

    // Here you could add email notification logic
    // await strapi.plugins['email'].services.email.send({...});

    return { data: entity };
  },
}));