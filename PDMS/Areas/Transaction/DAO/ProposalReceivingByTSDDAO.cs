using PDMS.Models;
using System.Collections.Generic;
using System.Linq;

namespace PDMS.Areas.Transaction.DAO
{
    public class ProposalReceivingByTSDDAO
    {
        public List<VW_ProductProposal> GetApprovedProposalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = db.VW_ProductProposal.Where(x => x.CheckedBy.Length > 0 && (x.ApprovedBy != null || x.ApprovedBy.Length > 0)).Select(x => x).OrderByDescending(x => x.ProposalNo).ToList();
                return proposalList;
            }
        }
    }
}