using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Globalization;
using System.Linq;
using System.Web;
using CrystalDecisions.Shared.Json;
using PDMS.Areas.PMD.Models;

namespace PDMS.Areas.PMD.DAO
{
    public class PMDRptDAO : ReturnData
    {
        //test//
        private readonly DbHelper _dh = new DbHelper();

        public object GetProjectBriefList(string FromDate, string ToDate)
        {
            try
            {
                DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
                using (PDMSEntities db = new PDMSEntities())
                {
                    int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                    var list = (from p in db.ProductBriefs
                                    //join x in db.ProjectApprovalMsts on t.ProjectNo equals x.ProjectNo
                                join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                                join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                                //where (from pa in db.ProductBriefApprovals where pa.ApprovalStatus == "Approved" select pa.ProjectNo).Contains(p.ProjectNo)
                                where (v.ProposalDate >= fromDate && v.ProposalDate <= toDate && v.DepartmentCode== "0001") 
                                orderby p.ProjectNo descending
                                select new
                                {
                                    v.ProposalNo,
                                    v.GenericStrength,
                                    v.DosageName,
                                    v.ProposalDate,
                                    p.ProductBriefID,
                                    p.ProjectNo,
                                }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                    return list;
                }
            }
            catch (Exception e)
            {
                return e.Message;
            }
        }

        public object GetGanttChartList(string FromDate, string ToDate)
        {
            try
            {
                DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);

                using (PDMSEntities db = new PDMSEntities())
                {
                    var AllGanttChartList = (from g in db.GanttChartMsts
                                             join ga in db.GanttChartDtls on g.GanttChartMstID equals ga.GanttChartMstID
                                             join v in db.VW_ProductProposal on g.ProjectNo equals v.ProjectNo
                                             where (from u in db.GanttChartApprovalDtls where (u.ApprovalStatus == "Approved" && u.DepartmentCode=="0001") select u.GanttChartID).Contains(g.GanttChartMstID)
                                             select new
                                             {
                                                 v.GenericStrength,
                                                 v.DosageName,
                                                 v.ProposalDate,
                                                 PreparedBy = v.Username,
                                                 GanttChartMstID = (int?)g.GanttChartMstID,
                                                 g.ProjectNo,
                                             }
                        ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return AllGanttChartList;
                }
            }
            catch (Exception e)
            {
                return e.Message;
            }
        }

        public object EmpProjectMapMaster()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var mpList = (from t in db.EmpProjectMappings
                              from tx in db.ProjectApprovalMsts
                              join u in db.VW_ProductProposal on tx.ProposalNo equals u.ProposalNo
                              join cm in db.CompanyInfoes on t.CompanyCode equals cm.CompanyCode
                              join cu in db.CompUnitInfoes on tx.CompUnitCode equals cu.CompUnitCode
                              orderby u.ProposalNo descending
                              select new
                              {
                                  u.ProposalNo,
                                  t.ProjectNo,
                                  u.GenericStrength,
                                  u.DosageName,
                                  u.ProposalDate,
                                  cm.CompanyName,
                                  t.CompanyCode,
                                  tx.CompUnitCode,
                                  cu.CompUnitName
                              }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                return mpList;
            }
        }

        public object GetProjectApprovalList(string FromDate, string ToDate)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                var mpList = (from t in db.ProjectApprovalMsts
                              join u in db.VW_ProductProposal on t.ProposalNo equals u.ProposalNo
                              where (u.ProposalDate >= fromDate && u.ProposalDate <= toDate && u.DepartmentCode=="0001")
                              orderby u.ProposalNo descending
                              select new
                              {
                                  u.ProposalNo,
                                  t.ProjectNo,
                                  u.GenericStrength,
                                  u.DosageName,
                                  t.ApprovalDate,
                              }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                return mpList;
            }
        }

        public object GetMFRList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allMfrList = (from mm in db.MfrMsts
                                  join vpp in db.VW_ProductProposal on mm.ProposalNo equals vpp.ProposalNo
                                  select new
                                  {
                                      vpp.ProposalNo,
                                      vpp.GenericStrength,
                                      vpp.TherapeuticName,
                                      vpp.DosageName,
                                  }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);

                return allMfrList;
            }
        }

        public DataTable GetProductProposalRPT(string reportData, string FromDate, string ToDate)
        {
            string qry = "Select * from VW_RPT_NewProductProposal vnp WHERE vnp.ProposalDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103) ";
            if (!string.IsNullOrEmpty(reportData) && reportData != "ALL")
            {
                qry += " and vnp.ProposalNo= '" + reportData + "'";
            }
            DataTable productProposalList = _dh.GetDataTable(qry);
            return productProposalList;
        }

        public DataTable GetProposalApprovalRPT(string reportData, string FromDate, string ToDate)
        {
            string qry = "Select * from VW_RPT_ProposalApproval WHERE ProposalDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";

            if (!string.IsNullOrEmpty(reportData) && reportData != "ALL")
            {
                qry += " and ProposalNo= '" + reportData + "'";
            }
            DataTable productProposalList = _dh.GetDataTable(qry);
            return productProposalList;
        }

        public DataTable GetGanttChartRPT(string reportData)
        {
            string qry = "Select * from VW_GanttChart WHERE ProjectNo= '" + reportData + "' ORDER BY ActivityID, ActivityTaskID";

            DataTable ganttChartList = _dh.GetDataTable(qry);
            return ganttChartList;
        }


        public DataTable GetProductBriefRPT(string reportData)
        {
            string qry = "Select * from VW_RPT_ProductBrief";
            if (!(string.IsNullOrEmpty(reportData)) && (reportData != "ALL"))
            {
                qry += " WHERE ProjectNo= '" + reportData + "'";
            }
            DataTable productBriefList = _dh.GetDataTable(qry);
            return productBriefList;
        }

        public object GetProductProposalList(string FromDate, string ToDate)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    var proposalList = (from pp in db.VW_ProductProposal
                                        where pp.ProposalDate >= fromDate && pp.ProposalDate <= toDate && pp.DepartmentCode == "0001"
                                        && (from npp in db.VW_RPT_NewProductProposal select npp.ProposalNo).Contains(pp.ProposalNo)

                                        select new
                                        {
                                            pp.ProposalNo,
                                            pp.GenericStrength,
                                            pp.DosageForm,
                                            pp.DosageName,
                                            pp.ProposalDate
                                        }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                    return proposalList;
                }
                catch (Exception e)
                {
                    return e.InnerException.InnerException.Message;
                }
            }
        }


        internal DataTable GetMFRRPT(string reportData)
        {
            string qry =
                "SELECT a.*, mad.StrengthInWorld  madStrengthInWorld, mad.StrengthInDomestic madStrengthInDomestic, dmad.DosageName dmadDosageName, " +
                " tmds.TherapeuticName tmdsTherapeuticName, mds.DosageForm mdsDosageForm, mds.strength mdsstrength, mds.comments mdscomments, " +
                " tmark.TherapeuticName tmarkTherapeuticName, mark.MarketSizeInTk markMarketSizeInTk, mark.Growth markGrowth, mark.Evolution markEvolution, " +
                " pmdir.CompanyName pmdirCompanyName, mdir.Brand mdirBrand, mdir.MatShare mdirMatShare, mdir.MatValueInCr mdirMatValueInCr, mdir.Growth mdirGrowth, " +
                " pmindir.CompanyName pmindirCompanyName, mindir.Brand mindirBrand, mindir.MatShare mindirMatShare, mindir.MatValueInCr mindirMatValueInCr, mindir.Growth mindirGrowth, " +
                " mled.brand, pmled.packsizename, mled.priceperpack, mled.priceperunit " +
                " FROM VW_RPT_MFR A " +
                " Inner join MfrAvailableDoseDtl AS mad on a.mfrNo = mad.mfrNo " +
                " left join DosageFormInfo AS dmad on mad.DosageCode = dmad.DosageCode " +
                " Inner join MfrDoseStrategyDtl AS mds on a.mfrNo = mds.mfrNo " +
                " left join TherapeuticInfo AS tmds on mds.TherapeuticCode = tmds.TherapeuticCode " +
                " Inner join MfrMarketAnalysisDtl AS mark on a.mfrNo = mark.mfrNo " +
                " left join TherapeuticInfo AS tmark on mark.TherapeuticCode = tmark.TherapeuticCode " +
                " Inner join MfrDirectCompititorDtl AS mdir on a.mfrNo = mdir.mfrNo " +
                " left join PharmaCompanyInfo AS pmdir on mdir.CompanyCode = pmdir.CompanyCode " +
                " Inner join MfrIndirectCompititorDtl AS mindir on a.mfrNo = mindir.mfrNo " +
                " left join PharmaCompanyInfo AS pmindir on mindir.CompanyCode = pmindir.CompanyCode " +
                " Inner join MfrLeadingBrandPriceDtl AS mled on a.mfrNo = mled.mfrNo " +
                " left join PackSizeInfo AS pmled on  mled.PackSizeCode = pmled.PackSizeCode " +
                " WHERE A.ProposalNo = '" + reportData + "'";


            DataTable mfrList = _dh.GetDataTable(qry);
            return mfrList;
        }


        public object GetMFRProposalListRPT()
        {
            string empId = HttpContext.Current.Session["empID"].ToString();

            try
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    string qry =
                        " SELECT DISTINCT PreparedBy = (SELECT EmployeeName FROM EmployeeInfo WHERE EmployeeID = A.PreparedBy), " +
                        "            PmdApprovedBy = (SELECT EmployeeName FROM EmployeeInfo WHERE EmployeeID = A.PmdApprovedBy), " +
                        "            SBHApprovedBy = (SELECT EmployeeName FROM EmployeeInfo WHERE EmployeeID = A.SBHApprovedBy), " +
                        "            MarketingApprovedBy = (SELECT EmployeeName FROM EmployeeInfo WHERE EmployeeID = A.MarketingApprovedBy), " +
                        "            HoMApprovedBy = (SELECT EmployeeName FROM EmployeeInfo WHERE EmployeeID = A.HoMApprovedBy), " +
                        "            A.PreparedDate, " +
                        "            A.PmdApprovedDate, " +
                        "            A.SBHApprovedDate, " +
                        "            A.HoMApporvedDate, " +
                        "            A.MarketingApprovedDate, " +
                        "            A.ProposalNo, " +
                        "            B.ProposalDate, " +
                        "            B.GenericStrength," +
                        "            B.DosageName," +
                        "            A.MfrStatus," +
                        "            A.MfrNo," +
                        "            A.MfrDate," +
                        "            A.MfrID," +
                        "            A.ImpactOnExistingProduct," +
                        "            A.ClinicalAdvantage," +
                        "            A.PreparedByComments," +
                        "            A.MarketingComments," +
                        "            A.PmdComments," +
                        "            A.SBHComments," +
                        "            A.HoMComments," +
                        "            A.Remarks," +
                        "            A.SplAvailableDosage," +
                        "            A.RecommandedDosage," +
                        "            A.DataSourcePeriod," +
                        "            A.MarketDataSource," +
                        "            A.HoMApprovalStatus," +
                        "            A.PmdApprovalStatus," +
                        "            A.SBHApprovalStatus," +
                        "            A.MartketingApprovalStatus" +
                        "            FROM MfrMst A INNER JOIN  VW_ProductProposal B" +
                        "            ON A.ProposalNo = B.ProposalNo where A.PreparedBy IS NOT NULL " +
                        "  AND A.DataSourcePeriod IS NOT NULL AND A.MarketDataSource IS NOT NULL AND B.DepartmentCode = '0001' ORDER BY  A.ProposalNo DESC";
                    DataTable mfrList = _dh.GetDataTable(qry);

                    var mfrReportList = (from DataRow row in mfrList.Rows

                                         select new MFRReport
                                         {
                                             PreparedByComments = row["PreparedByComments"].ToString(),
                                             PreparedBy = row["PreparedBy"].ToString(),
                                             PreparedDate = row["PreparedDate"] == DBNull.Value ? "" : Convert.ToDateTime(row["PreparedDate"]).ToString("dd/MM/yyyy"),
                                             PmdComments = row["PmdComments"].ToString(),
                                             PmdApprovedBy = row["PmdApprovedBy"].ToString(),
                                             SBHComments = row["SBHComments"].ToString(),
                                             SBHApprovedBy = row["SBHApprovedBy"].ToString(),
                                             PmdApprovedDate = row["PmdApprovedDate"] is DBNull ? "" : Convert.ToDateTime(row["PmdApprovedDate"]).ToString("dd/MM/yyyy"),
                                             SBHApprovedDate = row["SBHApprovedDate"] is DBNull ? "" : Convert.ToDateTime(row["SBHApprovedDate"]).ToString("dd/MM/yyyy"),
                                             MarketingComments = row["MarketingComments"].ToString(),
                                             MarketingApprovedBy = row["MarketingApprovedBy"].ToString(),
                                             MarketingApprovedDate = row["MarketingApprovedDate"] is DBNull ? "" : Convert.ToDateTime(row["MarketingApprovedDate"]).ToString("dd/MM/yyyy"),
                                             HoMComments = row["HoMComments"].ToString(),
                                             HoMApprovedBy = row["HoMApprovedBy"].ToString(),
                                             HoMApporvedDate = row["HoMApporvedDate"] is DBNull ? "" : Convert.ToDateTime(row["HoMApporvedDate"]).ToString("dd/MM/yyyy"),
                                             ProposalNo = row["ProposalNo"].ToString(),
                                             ProposalDate = Convert.ToDateTime(row["ProposalDate"]).ToString("dd/MM/yyyy"),
                                             GenericStrength = row["GenericStrength"].ToString(),
                                             DosageName = row["DosageName"].ToString(),
                                             MfrStatus = row["MfrStatus"].ToString(),
                                             MfrNo = row["MfrNo"].ToString(),
                                             MfrDate = Convert.ToDateTime(row["MfrDate"]).ToString("dd/MM/yyyy"),
                                             MfrID = row["MfrID"].ToString(),
                                             ImpactOnExistingProduct = row["ImpactOnExistingProduct"].ToString(),
                                             ClinicalAdvantage = row["ClinicalAdvantage"].ToString(),
                                             Remarks = row["Remarks"].ToString(),
                                             SplAvailableDosage = row["SplAvailableDosage"].ToString(),
                                             RecommandedDosage = row["RecommandedDosage"].ToString(),
                                             DataSourcePeriod = row["DataSourcePeriod"].ToString(),
                                             MarketDataSource = row["MarketDataSource"].ToString(),

                                             HoMApprovalStatus = row["HoMApprovalStatus"].ToString(),
                                             PmdApprovalStatus = row["PmdApprovalStatus"].ToString(),
                                             SBHApprovalStatus = row["SBHApprovalStatus"].ToString(),
                                             MartketingApprovalStatus = row["MartketingApprovalStatus"].ToString()

                                         }).ToList();
                    return mfrReportList;
                }

            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                throw;
            }

        }


        public object ProductSummaryDateWise(string FromDate, string ToDate, string Department)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "dd/MM/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "dd/MM/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    var pList = (from vr in db.VW_RPT_ProposalSummaryFinal
                                 where vr.CoOrdinatorApproval >= fromDate && vr.CoOrdinatorApproval <= toDate && vr.Department == Department
                                 select new
                                 {
                                     vr.PMD,
                                     vr.TSD,
                                     vr.FRD,
                                     vr.DosageName,
                                     vr.PackagingName,
                                     vr.PackSizeName,
                                     vr.ProductNatureName,
                                     vr.ProposalUnitSelection,
                                     vr.UnitName,
                                     vr.StabilityStart,
                                     vr.ProjectNo,
                                     vr.QAStabilityDate,
                                     vr.GenericStrength,
                                     vr.ProposalNo,
                                     vr.CoOrdinatorApproval,
                                     vr.ManuFeasibilityStudy,
                                     vr.TFRApproval,
                                     vr.GanttDept,
                                     vr.BriefDept,
                                     vr.MFRMrktApproval,
                                     vr.ProposalFinalApproval,
                                     vr.ProductBrief,
                                     vr.GanttChart,
                                     vr.APIRequisition,
                                     vr.TSDSampleSend,
                                     vr.StabilityEnd,
                                     vr.AnnexureApproval,
                                     vr.RecipeApproval,
                                     vr.PriceApproval,
                                     vr.LaunchingStatus,
                                     vr.LaunchingStatusDate,
                                     vr.LaunchDate
                                 }).Distinct().ToList().OrderBy(x => x.ProposalNo);
                    return pList;
                }
                catch (Exception e)
                {
                    return e.Message;
                }
            }
        }
    }
}