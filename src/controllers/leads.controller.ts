import {
  Count,
  CountSchema,
  FilterExcludingWhere,
  repository,
  Where
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  param,
  patch,
  post,
  put,
  requestBody,
  response,
} from '@loopback/rest';
import {Leads} from '../models';
import {LeadsRepository} from '../repositories';

export class LeadsController {
  constructor(
    @repository(LeadsRepository)
    public leadsRepository: LeadsRepository,
  ) { }

  @post('/leads')
  @response(200, {
    description: 'Leads model instance',
    content: {'application/json': {schema: getModelSchemaRef(Leads)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Leads, {
            title: 'NewLeads',
            exclude: ['id'],
          }),
        },
      },
    })
    leads: Omit<Leads, 'id'>,
  ): Promise<Leads> {
    return this.leadsRepository.create(leads);
  }

  @get('/leads/count')
  @response(200, {
    description: 'Leads model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Leads) where?: Where<Leads>,
  ): Promise<Count> {
    return this.leadsRepository.count(where);
  }
  @get('/leads')
  @response(200, {
    description: 'Paginated Leads',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            data: {
              type: 'array',
              items: getModelSchemaRef(Leads, {includeRelations: true}),
            },
            total: {type: 'number'},
          },
        },
      },
    },
  })
  async find(
    @param.query.number('page') page: number = 1,
    @param.query.number('limit') limit: number = 5,
    @param.query.string('search') search?: string,
  ): Promise<{data: Leads[]; total: number}> {

    const skip = (page - 1) * limit;

    let where = {};

    if (search) {
      where = {
        or: [
          {name: {like: `%${search}%`}},
          {email: {like: `%${search}%`}},
          {mobile: {like: `%${search}%`}}
        ]
      };
    }

    const data = await this.leadsRepository.find({
      where,
      limit,
      skip,
      order: ['id DESC'], // optional sorting
    });

    const countResult = await this.leadsRepository.count();
    const total = countResult.count;

    return {data, total};
  }

  @patch('/leads')
  @response(200, {
    description: 'Leads PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Leads, {partial: true}),
        },
      },
    })
    leads: Leads,
    @param.where(Leads) where?: Where<Leads>,
  ): Promise<Count> {
    return this.leadsRepository.updateAll(leads, where);
  }

  @get('/leads/{id}')
  @response(200, {
    description: 'Leads model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Leads, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(Leads, {exclude: 'where'}) filter?: FilterExcludingWhere<Leads>
  ): Promise<Leads> {
    return this.leadsRepository.findById(id, filter);
  }

  @patch('/leads/{id}')
  @response(204, {
    description: 'Leads PATCH success',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Leads, {partial: true}),
        },
      },
    })
    leads: Leads,
  ): Promise<void> {
    await this.leadsRepository.updateById(id, leads);
  }

  @put('/leads/{id}')
  @response(204, {
    description: 'Leads PUT success',
  })
  async replaceById(
    @param.path.number('id') id: number,
    @requestBody() leads: Leads,
  ): Promise<void> {
    await this.leadsRepository.replaceById(id, leads);
  }

  @del('/leads/{id}')
  @response(204, {
    description: 'Leads DELETE success',
  })
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    await this.leadsRepository.deleteById(id);
  }
}
