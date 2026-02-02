using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.IMD.Models
{
    public class MFRReport
    {
        public string PreparedBy { get; set; }
        public string PmdApprovedBy { get; set; }
        public string SBHApprovedBy { get; set; }
        public string MarketingApprovedBy { get; set; }
        public string HoMApprovedBy { get; set; }
        public string ProposalNo { get; set; }
        public string ProposalDate { get; set; }
        public string GenericStrength { get; set; }
        public string DosageName { get; set; }
        public string MfrStatus { get; set; }
        public string MfrNo { get; set; }
        public string MfrDate { get; set; }
        public string MfrID { get; set; }
        public string ImpactOnExistingProduct { get; set; }
        public string ClinicalAdvantage { get; set; }
        public string PreparedByComments { get; set; }
        public string Remarks { get; set; }
        public string SplAvailableDosage { get; set; }
        public string RecommandedDosage { get; set; }
        public string DataSourcePeriod { get; set; }
        public string MarketDataSource { get; set; }
        public string PreparedDate { get; set; }
        public string PmdApprovedDate { get; set; }
        public string SBHApprovedDate { get; set; }
        public string MarketingApprovedDate { get; set; }
        public string HoMApporvedDate { get; set; }
        public string MarketingComments { get; set; }
        public string PmdComments { get; set; }
        public string SBHComments { get; set; }
        public string HoMComments { get; set; }

        public string HoMApprovalStatus { get; set; }
        public string PmdApprovalStatus { get; set; }
        public string SBHApprovalStatus { get; set; }
        public string MartketingApprovalStatus { get; set; }
    }
}