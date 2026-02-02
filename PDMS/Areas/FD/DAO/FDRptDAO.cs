using PDMS.Common;
using PDMS.Models;
using System;
using System.Data;
using System.Globalization;
using System.Linq;

namespace PDMS.Areas.FD.DAO
{
    public class FDRptDAO : ReturnData
    {
        private readonly DbHelper _dh = new DbHelper();

        public object GetFeasibilityReportList(string FromDate, string ToDate)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                var proposalList = (from mfr in db.ManufacturerFeasibilityReports
                                    join vpp in db.VW_ProductProposal on mfr.ProposalNo equals vpp.ProposalNo
                                    join mfs in db.ManufacturingFeasibilityStudies on mfr.ProposalNo equals mfs.ProposalNo
                                    where (mfr.CommentsDate >= fromDate && mfr.CommentsDate <= toDate)
                                    select new
                                    {
                                        vpp.ProposalNo,
                                        vpp.GenericStrength,
                                        vpp.TherapeuticName,
                                        vpp.DosageName,
                                        vpp.ProductNatureName,
                                        vpp.Department
                                        //mfr.CommentsDate,
                                        //mfr.Comments
                                    }).Distinct().ToList();
                return proposalList;
            }
        }

        public object GetPoReceiveDetailsList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var poRcvDtlList = (from pri in db.PoReceiveInfoes
                                        join iti in db.ItemTypeInfoes on pri.ItemTypeCode equals iti.ItemTypeCode
                                        join vpi in db.VW_ProductInfo on pri.ProjectNo equals vpi.ProjectNo
                                        join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                        join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                        join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                        where (pri.PoReceiveDate >= fromDate && pri.PoReceiveDate <= toDate)
                                        select new
                                        {
                                            vpi.ProjectNo,
                                            vpi.GenericStrength,
                                            vpi.DosageName,
                                            vpi.TherapeuticName,
                                            vpi.Department,
                                           // pri.PoReceiveDate,
                                            ci.CompanyName,
                                            cui.CompUnitName
                                        }).Distinct().ToList();
                    return poRcvDtlList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var poRcvDtlList = (from pri in db.PoReceiveInfoes
                                        join iti in db.ItemTypeInfoes on pri.ItemTypeCode equals iti.ItemTypeCode
                                        join vpi in db.VW_ProductInfo on pri.ProjectNo equals vpi.ProjectNo
                                        join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                        join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                        join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                        where (pri.PoReceiveDate >= fromDate && pri.PoReceiveDate <= toDate
                                        && pam.CompanyCode == CompanyCode
                                       && pam.CompUnitCode == CompanyUnitCode)
                                        select new
                                        {
                                            vpi.ProjectNo,
                                            vpi.GenericStrength,
                                            vpi.DosageName,
                                            vpi.TherapeuticName,
                                            vpi.Department,
                                          //  pri.PoReceiveDate,
                                            ci.CompanyName,
                                            cui.CompUnitName
                                        }).Distinct().ToList();
                    return poRcvDtlList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var poRcvDtlList = (from pri in db.PoReceiveInfoes
                                        join iti in db.ItemTypeInfoes on pri.ItemTypeCode equals iti.ItemTypeCode
                                        join vpi in db.VW_ProductInfo on pri.ProjectNo equals vpi.ProjectNo
                                        join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                        join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                        join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                        where (pri.PoReceiveDate >= fromDate && pri.PoReceiveDate <= toDate
                                        && pam.CompanyCode == CompanyCode)
                                        select new
                                        {
                                            vpi.ProjectNo,
                                            vpi.GenericStrength,
                                            vpi.DosageName,
                                            vpi.TherapeuticName,
                                            vpi.Department,
                                           // pri.PoReceiveDate,
                                            ci.CompanyName,
                                            cui.CompUnitName
                                        }).Distinct().ToList();
                    return poRcvDtlList;
                }
                else
                {
                    return "A";
                }
            }
        }

        public object GetPoPvBatctDetailsList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var poPvDtlList = (from vpi in db.VW_ProductInfo
                                       join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                       join pbd in db.PoPvBatchDetails on vpi.ProjectNo equals pbd.ProjectNo
                                       join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                       join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                       where (pbd.RequisitionDate >= fromDate && pbd.RequisitionDate <= toDate)
                                       select new
                                       {
                                           vpi.ProjectNo,
                                           vpi.GenericStrength,
                                           vpi.TherapeuticName,
                                           vpi.DosageName,
                                           vpi.Department,
                                           //pbd.RequisitionDate,
                                           ci.CompanyName,
                                           cui.CompUnitName
                                       }).Distinct().ToList();
                    return poPvDtlList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var poPvDtlList = (from vpi in db.VW_ProductInfo
                                       join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                       join pbd in db.PoPvBatchDetails on vpi.ProjectNo equals pbd.ProjectNo
                                       join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                       join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                       where (pbd.RequisitionDate >= fromDate && pbd.RequisitionDate <= toDate
                                       && pam.CompanyCode == CompanyCode
                                       && pam.CompUnitCode == CompanyUnitCode)
                                       select new
                                       {
                                           vpi.ProjectNo,
                                           vpi.GenericStrength,
                                           vpi.TherapeuticName,
                                           vpi.DosageName,
                                           vpi.Department,
                                          // pbd.RequisitionDate,
                                           ci.CompanyName,
                                           cui.CompUnitName
                                       }).Distinct().ToList();
                    return poPvDtlList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var poPvDtlList = (from vpi in db.VW_ProductInfo
                                       join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                       join pbd in db.PoPvBatchDetails on vpi.ProjectNo equals pbd.ProjectNo
                                       join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                       join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                       where (pbd.RequisitionDate >= fromDate && pbd.RequisitionDate <= toDate
                                       && pam.CompanyCode == CompanyCode)
                                       select new
                                       {
                                           vpi.ProjectNo,
                                           vpi.GenericStrength,
                                           vpi.TherapeuticName,
                                           vpi.DosageName,
                                           vpi.Department,
                                          // pbd.RequisitionDate,
                                           ci.CompanyName,
                                           cui.CompUnitName
                                       }).Distinct().ToList();
                    return poPvDtlList;
                }
                else
                {
                    return "A";
                }
            }
        }

        public object GetMFRMarketAnalysisList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllMFRMarketAnalysis = (from m in db.MfrMsts
                                            join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                            where (m.PmdApprovedBy == null || m.PmdApprovalStatus != "Approved") && (m.MarketingApprovedBy == null || m.MartketingApprovalStatus != "Approved") && m.PreparedBy != null
                                                  && m.DataSourcePeriod != null
                                                  && m.MarketDataSource != null
                                            orderby m.ProposalNo descending
                                            select new
                                            {
                                                m.ProposalNo,
                                                vp.GenericStrength,
                                                vp.DosageName,
                                                vp.Department,
                                                m.MfrStatus,
                                                m.MfrNo,
                                                m.MfrID,
                                                m.PreparedBy,
                                                m.DataSourcePeriod,
                                                m.MarketDataSource
                                            }).Distinct().ToList();
                return AllMFRMarketAnalysis;
            }
        }

        public DataTable GetMFStudyRPT(string reportData, string FromDate, string ToDate)
        {
            string qry = "Select * from VW_RPT_MFStudy where CommentsDate between convert(date, '" + FromDate + "', 103) and DATEADD(day, 1, convert(date, '" + ToDate + "', 103))";
            if (!string.IsNullOrEmpty(reportData) && reportData != "ALL")
            {
                qry += " and ProposalNo= '" + reportData + "'";
            }
            DataTable mFStudyList = _dh.GetDataTable(qry);
            return mFStudyList;
        }

        public DataTable GetMFRRPT(string reportData)
        {
            string qry = "Select * from VW_RPT_MFStudy WHERE ProposalNo= '" + reportData + "'";

            DataTable productBriefList = _dh.GetDataTable(qry);
            return productBriefList;
        }

        public DataTable GetPoPvBatchDetailsRPT(string ProjectNo, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            string qry = "Select * from VW_RPT_POPVBatchDetails where RequisitionDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }
            if (!string.IsNullOrEmpty(ProjectNo) && ProjectNo != "ALL")
            {
                qry += " and ProjectNo= '" + ProjectNo + "'";
            }

            DataTable poPvBatchDtlList = _dh.GetDataTable(qry);
            return poPvBatchDtlList;
        }

        public DataTable GetPoReceiveDetailsRPT(string ProjectNo, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            string qry = "Select * from VW_RPT_PoReciveDetails where PoReceiveDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }
            if (!string.IsNullOrEmpty(ProjectNo) && ProjectNo != "ALL")
            {
                qry += " and ProjectNo= '" + ProjectNo + "'";
            }
            DataTable poReceiveDtlList = _dh.GetDataTable(qry);
            return poReceiveDtlList;
        }
    }
}