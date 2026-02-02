using PDMS.Common;
using PDMS.Models;
using System;
using System.Data;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class TSDRptDAO : ReturnData
    {
        private readonly DbHelper _dh = new DbHelper();

        public string FromDate { get; private set; }

        public object GetAllProposalFromMFR(string FromDate, string ToDate)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProposalFromMFR = (from m in db.ManufacturerFeasibilityReports
                                          join vp in db.VW_ProductProposal on m.ProposalNo equals vp.ProposalNo
                                          where !(from t in db.TfrMsts select t.ProposalNo).Contains(m.ProposalNo)
                                          && (vp.ProposalDate >= fromDate && vp.ProposalDate <= toDate)
                                          orderby m.ProposalNo descending
                                          select new
                                          {
                                              m.ProposalNo,
                                              vp.GenericStrength,
                                              vp.DosageName,
                                              vp.Department
                                          }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                return AllProposalFromMFR;
            }
        }

        public object GetPendingFinalRequisitionList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var allPFR = (from vrd in db.VW_RequisitionDetails
                                  join pam in db.ProjectApprovalMsts on vrd.ProjectNo equals pam.ProjectNo
                                  join vpi in db.VW_ProductInfo on vrd.ProjectNo equals vpi.ProjectNo
                                  join c in db.CompanyInfoes on pam.CompanyCode equals c.CompanyCode
                                  join cu in db.CompUnitInfoes on pam.CompUnitCode equals cu.CompUnitCode
                                  //join  vei in  VW_EmpInfo   on vrd.RaisedBy equals vei.EmployeeID
                                  //join  vpi in VW_ProductInfo   on vrd.ProjectNo equals vpi.ProjectNo
                                  where !(from vr in db.TSDRequisitionFinalizeMsts where vrd.ProjectNo == vr.ProjectNo select vr.RequisitionNo).Contains(vrd.RequisitionNo)
                                     && (vrd.RequisitionDate >= fromDate && vrd.RequisitionDate <= toDate)
                                  select new
                                  {
                                      vrd.ProjectNo,
                                      vpi.GenericStrength,
                                      vpi.DosageName,
                                      vpi.TherapeuticName,
                                      c.CompanyName,
                                      cu.CompUnitName
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                    return allPFR;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allPFR = (from vrd in db.VW_RequisitionDetails
                                  join pam in db.ProjectApprovalMsts on vrd.ProjectNo equals pam.ProjectNo
                                  join vpi in db.VW_ProductInfo on vrd.ProjectNo equals vpi.ProjectNo
                                  join c in db.CompanyInfoes on pam.CompanyCode equals c.CompanyCode
                                  join cu in db.CompUnitInfoes on pam.CompUnitCode equals cu.CompUnitCode
                                  where !(from vr in db.TSDRequisitionFinalizeMsts where vrd.ProjectNo == vr.ProjectNo select vr.RequisitionNo).Contains(vrd.RequisitionNo)
                                     && (vrd.RequisitionDate >= fromDate && vrd.RequisitionDate <= toDate
                                     && c.CompanyCode == CompanyCode
                                     && cu.CompUnitCode == CompanyUnitCode)
                                  select new
                                  {
                                      vrd.ProjectNo,
                                      vpi.GenericStrength,
                                      vpi.DosageName,
                                      vpi.TherapeuticName,
                                      c.CompanyName,
                                      cu.CompUnitName
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allPFR;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allPFR = (from vrd in db.VW_RequisitionDetails
                                  join pam in db.ProjectApprovalMsts on vrd.ProjectNo equals pam.ProjectNo
                                  join vpi in db.VW_ProductInfo on vrd.ProjectNo equals vpi.ProjectNo
                                  join c in db.CompanyInfoes on pam.CompanyCode equals c.CompanyCode
                                  join cu in db.CompUnitInfoes on pam.CompUnitCode equals cu.CompUnitCode
                                  where !(from vr in db.TSDRequisitionFinalizeMsts where vrd.ProjectNo == vr.ProjectNo select vr.RequisitionNo).Contains(vrd.RequisitionNo)
                                     && (vrd.RequisitionDate >= fromDate && vrd.RequisitionDate <= toDate
                                     && c.CompanyCode == CompanyCode
                                     )
                                  select new
                                  {
                                      vrd.ProjectNo,
                                      vpi.GenericStrength,
                                      vpi.DosageName,
                                      vpi.TherapeuticName,
                                      c.CompanyName,
                                      cu.CompUnitName
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allPFR;
                }
                else
                {
                    return false;
                }
            }
        }

        public object GetRequisitionWisePriceApprProjectList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var allPriceApprList = (from pi in db.VW_ProductInfo
                                            join rpam in db.TSDReqPriceApprovalMsts on pi.ProjectNo equals rpam.ProjectNo
                                            join rpad in db.TSDReqPriceApprovalDtls on rpam.ReqPriceApprovalMstID equals rpad.ReqPriceApprovalMstID
                                            join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                            join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                            join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                            where (rpad.ApprovalDate >= fromDate && rpad.ApprovalDate <= toDate)
                                            select new
                                            {
                                                pi.ProjectNo,
                                                pi.GenericStrength,
                                                ci.CompanyName,
                                                cui.CompUnitName
                                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                    return allPriceApprList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allPriceApprList = (from pi in db.VW_ProductInfo
                                            join rpam in db.TSDReqPriceApprovalMsts on pi.ProjectNo equals rpam.ProjectNo
                                            join rpad in db.TSDReqPriceApprovalDtls on rpam.ReqPriceApprovalMstID equals rpad.ReqPriceApprovalMstID
                                            join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                            join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                            join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                            where (rpad.ApprovalDate >= fromDate && rpad.ApprovalDate <= toDate
                                            && pam.CompanyCode == CompanyCode
                                            && pam.CompUnitCode == CompanyUnitCode)
                                            select new
                                            {
                                                pi.ProjectNo,
                                                pi.GenericStrength,
                                                ci.CompanyName,
                                                cui.CompUnitName
                                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                    return allPriceApprList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allPriceApprList = (from pi in db.VW_ProductInfo
                                            join rpam in db.TSDReqPriceApprovalMsts on pi.ProjectNo equals rpam.ProjectNo
                                            join rpad in db.TSDReqPriceApprovalDtls on rpam.ReqPriceApprovalMstID equals rpad.ReqPriceApprovalMstID
                                            join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                            join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                            join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                            where (rpad.ApprovalDate >= fromDate && rpad.ApprovalDate <= toDate
                                            && pam.CompanyCode == CompanyCode)
                                            select new
                                            {
                                                pi.ProjectNo,
                                                pi.GenericStrength,
                                                ci.CompanyName,
                                                cui.CompUnitName
                                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allPriceApprList;
                }
                else
                {
                    return false;
                }
            }
        }

        public object GetPriceApprovalRequisitionNoByProjNoList(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allPriceApprRequiList = (from pi in db.VW_ProductInfo
                                             join rpam in db.TSDReqPriceApprovalMsts on pi.ProjectNo equals rpam.ProjectNo
                                             join rpad in db.TSDReqPriceApprovalDtls on rpam.ReqPriceApprovalMstID equals rpad.ReqPriceApprovalMstID
                                             join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                             join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                             join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                             where (rpam.ProjectNo == ProjectNo)
                                             select new
                                             {
                                                 rpam.RequisitionNo,
                                                 pi.GenericStrength,
                                                 pi.DosageName,
                                                 pi.TherapeuticName,
                                                 rpam.RequisitionDate,
                                                 ci.CompanyName,
                                                 cui.CompUnitName
                                             }).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);

                return allPriceApprRequiList;
            }
        }

        public object GetPurchaseOrderRequisitionNoByProjNoList(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allPurProjList = (from pi in db.VW_ProductInfo
                                      join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                      join pom in db.PoMsts on pi.ProjectNo equals pom.ProjectNo
                                      join pod in db.PoDtls on pom.PoMstID equals pod.PoMstID
                                      join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                      join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                      where (pi.ProjectNo == ProjectNo)
                                      select new
                                      {
                                          pom.RequisitionNo,
                                          pi.GenericStrength,
                                          pi.DosageName,
                                          pi.TherapeuticName,
                                          pom.RequisitionDate,
                                          ci.CompanyName,
                                          cui.CompUnitName
                                      }).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                return allPurProjList;
            }
        }

        public object GetPurchaseOrderProjectList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var allPurProjList = (from pi in db.VW_ProductInfo
                                          join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                          join pom in db.PoMsts on pi.ProjectNo equals pom.ProjectNo
                                          join pod in db.PoDtls on pom.PoMstID equals pod.PoMstID
                                          join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                          join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                          where (pom.PoDate >= fromDate && pom.PoDate <= toDate)
                                          select new
                                          {
                                              pi.ProjectNo,
                                              pi.GenericStrength,
                                              ci.CompanyName,
                                              cui.CompUnitName
                                          }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allPurProjList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allPurProjList = (from pi in db.VW_ProductInfo
                                          join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                          join pom in db.PoMsts on pi.ProjectNo equals pom.ProjectNo
                                          join pod in db.PoDtls on pom.PoMstID equals pod.PoMstID
                                          join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                          join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                          where (pom.PoDate >= fromDate && pom.PoDate <= toDate
                                          && ci.CompanyCode == CompanyCode
                                          && cui.CompUnitCode == CompanyUnitCode)
                                          select new
                                          {
                                              pi.ProjectNo,
                                              pi.GenericStrength,
                                              ci.CompanyName,
                                              cui.CompUnitName
                                          }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allPurProjList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allPurProjList = (from pi in db.VW_ProductInfo
                                          join pam in db.ProjectApprovalMsts on pi.ProjectNo equals pam.ProjectNo
                                          join pom in db.PoMsts on pi.ProjectNo equals pom.ProjectNo
                                          join pod in db.PoDtls on pom.PoMstID equals pod.PoMstID
                                          join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                          join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                          where (pom.PoDate >= fromDate && pom.PoDate <= toDate
                                           && ci.CompanyCode == CompanyCode)
                                          select new
                                          {
                                              pi.ProjectNo,
                                              pi.GenericStrength,
                                              ci.CompanyName,
                                              cui.CompUnitName
                                          }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                    return allPurProjList;
                }
                else
                {
                    return false;
                }
            }
        }

        public object GetComparativeStatementList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var allComStatList = (from tcm in db.TsdCSMsts
                                          join tcd in db.TsdCSDtls on tcm.CSMstID equals tcd.CSMstID
                                          join pam in db.ProjectApprovalMsts on tcm.ProjectNo equals pam.ProjectNo
                                          join vpi in db.VW_ProductInfo on tcm.ProjectNo equals vpi.ProjectNo
                                          join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                          join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                          where (tcm.RequisitionDate >= fromDate && tcm.RequisitionDate <= toDate)
                                          select new
                                          {
                                              tcm.RequisitionNo,
                                              vpi.GenericStrength,
                                              vpi.DosageName,
                                              vpi.TherapeuticName,
                                              ci.CompanyName,
                                              cui.CompUnitName
                                          }
                                   ).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allComStatList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allComStatList = (from tcm in db.TsdCSMsts
                                          join tcd in db.TsdCSDtls on tcm.CSMstID equals tcd.CSMstID
                                          join pam in db.ProjectApprovalMsts on tcm.ProjectNo equals pam.ProjectNo
                                          join vpi in db.VW_ProductInfo on tcm.ProjectNo equals vpi.ProjectNo
                                          join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                          join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                          where (tcm.RequisitionDate >= fromDate && tcm.RequisitionDate <= toDate
                                          && pam.CompanyCode == CompanyCode
                                          && pam.CompUnitCode == CompanyUnitCode)
                                          select new
                                          {
                                              tcm.RequisitionNo,
                                              vpi.GenericStrength,
                                              vpi.DosageName,
                                              vpi.TherapeuticName,
                                              ci.CompanyName,
                                              cui.CompUnitName
                                          }
                                  ).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allComStatList;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allComStatList = (from tcm in db.TsdCSMsts
                                          join tcd in db.TsdCSDtls on tcm.CSMstID equals tcd.CSMstID
                                          join pam in db.ProjectApprovalMsts on tcm.ProjectNo equals pam.ProjectNo
                                          join vpi in db.VW_ProductInfo on tcm.ProjectNo equals vpi.ProjectNo
                                          join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                          join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                          where (tcm.RequisitionDate >= fromDate && tcm.RequisitionDate <= toDate
                                          && pam.CompanyCode == CompanyCode)
                                          select new
                                          {
                                              tcm.RequisitionNo,
                                              vpi.GenericStrength,
                                              vpi.DosageName,
                                              vpi.TherapeuticName,
                                              ci.CompanyName,
                                              cui.CompUnitName
                                          }
                                  ).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allComStatList;
                }
                else
                {
                    return false;
                }
            }
        }

        public object GetComparativeItemListByRequisitionNo(string requisitionNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = (from tcm in db.TsdCSMsts
                                join iti in db.ItemTypeInfoes on tcm.ItemTypeCode equals iti.ItemTypeCode
                                where (tcm.RequisitionNo == requisitionNo)
                                select new
                                {
                                    tcm.RequisitionNo,
                                    tcm.ItemTypeCode,
                                    iti.ItemTypeName,
                                    tcm.ItemName
                                }
                              ).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                return itemList;
            }
        }

        public object GetItemListByRequisitionNo(string RequisitionNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = (from qm in db.TSDQuotationMsts
                                join iti in db.ItemTypeInfoes on qm.ItemTypeCode equals iti.ItemTypeCode
                                where (qm.RequisitionNo == RequisitionNo)
                                select new
                                {
                                    qm.RequisitionNo,
                                    qm.ItemTypeCode,
                                    iti.ItemTypeName,
                                    qm.ItemName
                                }).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                return itemList;
            }
        }

        public object GetQuotationDetailsList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var allQD = (from qd in db.TSDQuotationDtls
                                 join qm in db.TSDQuotationMsts on qd.QuotationMstID equals qm.QuotationMstID
                                 join vpi in db.VW_ProductInfo on qm.ProjectNo equals vpi.ProjectNo
                                 join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                 join iti in db.ItemTypeInfoes on qm.ItemTypeCode equals iti.ItemTypeCode
                                 join ci in db.CurrencyInfoes on qd.Currency equals ci.CurrencyCode into jci
                                 from subCurrencyIno in jci.DefaultIfEmpty()
                                 join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                 join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                 where (qm.RequisitionDate >= fromDate && qm.RequisitionDate <= toDate)
                                 select new
                                 {
                                     qm.RequisitionNo,
                                     vpi.GenericStrength,
                                     vpi.DosageName,
                                     vpi.TherapeuticName,
                                     ci.CompanyName,
                                     cui.CompUnitName
                                 }).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allQD;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allQD = (from qd in db.TSDQuotationDtls
                                 join qm in db.TSDQuotationMsts on qd.QuotationMstID equals qm.QuotationMstID
                                 join vpi in db.VW_ProductInfo on qm.ProjectNo equals vpi.ProjectNo
                                 join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                 join iti in db.ItemTypeInfoes on qm.ItemTypeCode equals iti.ItemTypeCode
                                 join ci in db.CurrencyInfoes on qd.Currency equals ci.CurrencyCode into jci
                                 from subCurrencyIno in jci.DefaultIfEmpty()
                                 join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                 join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                 where (qm.RequisitionDate >= fromDate && qm.RequisitionDate <= toDate
                                 && pam.CompanyCode == CompanyCode
                                 && pam.CompUnitCode == CompanyUnitCode)
                                 select new
                                 {
                                     qm.RequisitionNo,
                                     vpi.GenericStrength,
                                     vpi.DosageName,
                                     vpi.TherapeuticName,
                                     ci.CompanyName,
                                     cui.CompUnitName
                                 }).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allQD;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allQD = (from qd in db.TSDQuotationDtls
                                 join qm in db.TSDQuotationMsts on qd.QuotationMstID equals qm.QuotationMstID
                                 join vpi in db.VW_ProductInfo on qm.ProjectNo equals vpi.ProjectNo
                                 join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                 join iti in db.ItemTypeInfoes on qm.ItemTypeCode equals iti.ItemTypeCode
                                 join ci in db.CurrencyInfoes on qd.Currency equals ci.CurrencyCode into jci
                                 from subCurrencyIno in jci.DefaultIfEmpty()
                                 join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                 join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                 where (qm.RequisitionDate >= fromDate && qm.RequisitionDate <= toDate
                                 && pam.CompanyCode == CompanyCode)
                                 select new
                                 {
                                     qm.RequisitionNo,
                                     vpi.GenericStrength,
                                     vpi.DosageName,
                                     vpi.TherapeuticName,
                                     ci.CompanyName,
                                     cui.CompUnitName
                                 }).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allQD;
                }
                else
                {
                    return false;
                }
            }
        }

        public object GetFinalizeRequisiitonList(string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                if (string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
                {
                    var allFR = (from tfm in db.TSDRequisitionFinalizeMsts
                                 join vpi in db.VW_ProductInfo on tfm.ProjectNo equals vpi.ProjectNo
                                 join tfd in db.TSDRequisitionFinalizeDtls on tfm.RequisitionFinalizeMstID equals tfd.RequisitionFinalizeMstID
                                 join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                 join iti in db.ItemTypeInfoes on tfd.ItemTypeCode equals iti.ItemTypeCode
                                 join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                 join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                 where (tfm.FinalizeDate >= fromDate && tfm.FinalizeDate <= toDate)
                                 select new
                                 {
                                     tfm.RequisitionNo,
                                     vpi.GenericStrength,
                                     vpi.DosageName,
                                     vpi.TherapeuticName,
                                     ci.CompanyName,
                                     cui.CompUnitName
                                 }
                           ).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allFR;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && !(string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allFR = (from tfm in db.TSDRequisitionFinalizeMsts
                                 join tfd in db.TSDRequisitionFinalizeDtls on tfm.RequisitionFinalizeMstID equals tfd.RequisitionFinalizeMstID
                                 join vpi in db.VW_ProductInfo on tfm.ProjectNo equals vpi.ProjectNo
                                 join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                 //join iti in db.ItemTypeInfoes on tfd.ItemTypeCode equals iti.ItemTypeCode
                                 join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                 join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                 where (tfm.FinalizeDate >= fromDate && tfm.FinalizeDate <= toDate
                                 && pam.CompanyCode == CompanyCode
                                 && pam.CompUnitCode == CompanyUnitCode)
                                 select new
                                 {
                                     tfm.RequisitionNo,
                                     vpi.GenericStrength,
                                     vpi.DosageName,
                                     vpi.TherapeuticName,
                                     ci.CompanyName,
                                     cui.CompUnitName
                                 }
                          ).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allFR;
                }
                else if (!(string.IsNullOrEmpty(CompanyCode)) && (string.IsNullOrEmpty(CompanyUnitCode)))
                {
                    var allFR = (from tfm in db.TSDRequisitionFinalizeMsts
                                 join vpi in db.VW_ProductInfo on tfm.ProjectNo equals vpi.ProjectNo
                                 join tfd in db.TSDRequisitionFinalizeDtls on tfm.RequisitionFinalizeMstID equals tfd.RequisitionFinalizeMstID
                                 join pam in db.ProjectApprovalMsts on vpi.ProjectNo equals pam.ProjectNo
                                 join iti in db.ItemTypeInfoes on tfd.ItemTypeCode equals iti.ItemTypeCode
                                 join ci in db.CompanyInfoes on pam.CompanyCode equals ci.CompanyCode
                                 join cui in db.CompUnitInfoes on pam.CompUnitCode equals cui.CompUnitCode
                                 where (tfm.FinalizeDate >= fromDate && tfm.FinalizeDate <= toDate
                                 && pam.CompanyCode == CompanyCode)
                                 select new
                                 {
                                     tfm.RequisitionNo,
                                     vpi.GenericStrength,
                                     vpi.DosageName,
                                     vpi.TherapeuticName,
                                     ci.CompanyName,
                                     cui.CompUnitName
                                 }
                          ).Distinct().ToList().OrderByDescending(x => x.RequisitionNo);
                    return allFR;
                }
                else
                {
                    return false;
                }
            }
        }

        public object GetApprovedTFRList(string FromDate, string ToDate)
        {
            try
            {

           
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllTFR = (from tfm in db.TfrMsts
                              join tdm in db.TfrDtls on tfm.TfrMstID equals tdm.TfrMstID
                              join vpm in db.VW_ProductProposal on tfm.ProposalNo equals vpm.ProposalNo
                              where(tfm.TfrDate>= fromDate && tfm.TfrDate <= toDate)
                              select new
                              {
                                  tfm.TfrMstID,
                                  tfm.ProposalNo,
                                  tfm.TfrDate,
                                  vpm.GenericStrength,
                                  vpm.DosageName,
                                  vpm.TherapeuticName,
                                  vpm.Department
                              }).Distinct().ToList().OrderByDescending(x => x.ProposalNo);
                return AllTFR;
            }
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                throw;
            }
        }

        public object GetPDInformList(string FromDate, string ToDate)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from p in db.FDInformProjectItemMsts
                            join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                            // join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            //where !(from t in db.VW_RequisitionDetails select t.ProjectNo).Contains(p.ProjectNo)
                            //&& r.EmployeeID == empId
                            where (p.InformedDate >= fromDate && p.InformedDate <= toDate)
                            orderby p.ProjectNo descending
                            select new
                            {
                                p.ProjectNo,
                                p.InformProjectItemMstID,
                                p.Remarks,
                                v.GenericStrength,
                                v.DosageName,
                                v.Department,
                                p.InformedDate
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public DataTable GetProposalPendingTFRRPT(string ProposalNo, string FromDate, string ToDate)
        {
            string qry = "SELECT * FROM VW_RPT_MFStudy vm WHERE vm.ProposalNo NOT IN (SELECT ProposalNo FROM TfrMst) AND vm.ProposalDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(ProposalNo) && ProposalNo != "ALL")
            {
                qry += " AND   vm.ProposalNo= '" + ProposalNo + "'";
            }
            DataTable proposalPendingList = _dh.GetDataTable(qry);
            return proposalPendingList;
        }

        public DataTable GetTFRDetailsRPT(string ProposalNo, string FromDate, string ToDate)
        {
            string qry = "Select * from VW_RPT_TfrDetails vt WHERE vt.PreparedDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(ProposalNo) && ProposalNo != "ALL")
            {
                qry += " and vt.ProposalNo= '" + ProposalNo + "'";
            }
            DataTable tfrDetailsList = _dh.GetDataTable(qry);
            return tfrDetailsList;
        }

        public DataTable GetProjectwiseItemDetailsRPT(string reportData, string FromDate, string ToDate)
        {
            string qry = "Select * from VW_RPT_ProjectWiseItemDetails vp WHERE vp.InformedDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(reportData) && reportData != "ALL")
            {
                qry += " and ProjectNo= '" + reportData + "'";
            }
            DataTable projectWiseItemDetailsList = _dh.GetDataTable(qry);
            return projectWiseItemDetailsList;
        }

        public DataTable GetPendingFinalRequisitionRPT(string reportData, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            string qry = "Select * from VW_RPT_PendingFinalRequisition WHERE RequisitionDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }

            if (!string.IsNullOrEmpty(reportData) && reportData != "ALL")
            {
                qry += " and ProjectNo= '" + reportData + "'";
            }
            DataTable pendingFinalRequisitionList = _dh.GetDataTable(qry);
            return pendingFinalRequisitionList;
        }

        public DataTable GetQuotationDetailsRPT(string reportData, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode, string ItemName, string ItemTypeName)
        {
            string qry = "Select * from VW_RPT_QuoationDetails WHERE RequisitionDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }

            qry += " and RequisitionNo = '" + reportData + "' and ItemName='" + ItemName + "' and ItemTypeName='" + ItemTypeName + "'";

            DataTable quotationDetailsList = _dh.GetDataTable(qry);
            return quotationDetailsList;
        }

        public DataTable GetFinalizeRequisitionRPT(string reportData, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            string qry = "Select * from VW_RPT_TsdReqFinalize WHERE FinalizeDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }
            if (!string.IsNullOrEmpty(reportData) && reportData != "ALL")
            {
                qry += " and RequisitionNo= '" + reportData + "'";
            }

            DataTable finalizeRequisitionList = _dh.GetDataTable(qry);
            return finalizeRequisitionList;
        }

        public DataTable GetComparativeStatementRPT(string RequisitionNo, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode, string ItemName, string ItemTypeName)
        {
            string qry = "Select * from VW_RPT_CompStatement WHERE RequisitionDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }

            qry += " and RequisitionNo = '" + RequisitionNo + "' and ItemName='" + ItemName + "' and ItemTypeName='" + ItemTypeName + "'";

            DataTable comprahensiveStatementList = _dh.GetDataTable(qry);
            return comprahensiveStatementList;
        }

        internal DataTable GetPurchaseOrderRPT(string ProjectNo, string RequisitionNoByProjNo, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            string qry = "Select * from VW_RPT_TsdPurchaseOrder WHERE PoDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }
            qry += " and ProjectNo ='" + ProjectNo + "'";
            if (!string.IsNullOrEmpty(RequisitionNoByProjNo) && RequisitionNoByProjNo != "ALL")
            {
                qry += " and RequisitionNo = '" + RequisitionNoByProjNo + "'";
            }

            DataTable purchaseOrderList = _dh.GetDataTable(qry);
            return purchaseOrderList;
        }

        internal DataTable GetRequisitionWisePriceApprovalRPT(string ProjectNo, string RequisitionNoByProjNo, string FromDate, string ToDate, string CompanyCode, string CompanyUnitCode)
        {
            string qry = "Select * from VW_RPT_TsdReqPriceApproval WHERE ApprovalDate between convert(date, '" + FromDate + "', 103) and convert(date, '" + ToDate + "', 103)";
            if (!string.IsNullOrEmpty(CompanyCode) && string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "'";
            }
            else if (!string.IsNullOrEmpty(CompanyCode) && !string.IsNullOrEmpty(CompanyUnitCode))
            {
                qry += " and CompanyCode = '" + CompanyCode + "' and CompUnitCode='" + CompanyUnitCode + "'";
            }
            qry += " and ProjectNo ='" + ProjectNo + "'";
            if (!string.IsNullOrEmpty(RequisitionNoByProjNo) && RequisitionNoByProjNo != "ALL")
            {
                qry += " and RequisitionNo = '" + RequisitionNoByProjNo + "'";
            }

            DataTable reqWisePriceApprList = _dh.GetDataTable(qry);
            return reqWisePriceApprList;
        }
    }
}