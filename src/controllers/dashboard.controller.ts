import {repository} from '@loopback/repository';
import {get} from '@loopback/rest';
import {LeadsRepository} from '../repositories';


export class DashboardController {
  constructor(@repository(LeadsRepository)
  public leadsRepository: LeadsRepository) { }

  @get('/dashboard/metrics')
  async getMetrics() {

    const totalLeads = await this.leadsRepository.count();

    const activeLeads = await this.leadsRepository.count({
      status: 'Active'
    });

    const inactiveLeads = await this.leadsRepository.count({
      status: 'Inactive'
    });

    const followUpLeads = await this.leadsRepository.count({
      status: 'Follow-up'
    });

    return {
      totalLeads: totalLeads.count,
      activeLeads: activeLeads.count,
      inactiveLeads: inactiveLeads.count,
      followUpLeads: followUpLeads.count
    };
  }
}
