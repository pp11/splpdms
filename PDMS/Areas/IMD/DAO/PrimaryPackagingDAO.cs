using Microsoft.Ajax.Utilities;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace PDMS.Areas.IMD.DAO
{
    public class PrimaryPackagingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from a in db.AdlStabilityStudyMsts select a.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.PrimaryPackagingMsts select a.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName
                                      }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public bool SavePrimaryPackaging(PrimaryPackagingMst mst, List<PrimaryPackagingDtl> dtls)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.PrimaryPackagingMstID == 0)
                    {
                        //mst.TestReqDate = DateTime.Now;
                        mst.PackagingBy = userId.ToString();
                        db.PrimaryPackagingMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.PrimaryPackagingMsts.Where(w => w.PrimaryPackagingMstID == mst.PrimaryPackagingMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                            item.ArtworkEndDate = mst.ArtworkEndDate;
                            item.ArtworkStartDate = mst.ArtworkStartDate;
                            item.ArtworkRemarks = mst.ArtworkRemarks;
                            item.ArtworkRemarks = mst.ArtworkRemarks;
                            item.InformToOtherDate = mst.InformToOtherDate;
                            item.ApprovalDate = mst.ApprovalDate;
                        }
                        db.SaveChanges();
                    }

                    MaxID = mst.PrimaryPackagingMstID.ToString();
                    _adt.InsertAudit("frmPrimaryPackaging", "PrimaryPackagingMst", IUMode, mst.ProjectNo, mst.PrimaryPackagingMstID);
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        return false;
                    }
                }
                try
                {
                    var del = (from y in db.PrimaryPackagingDtls
                               where y.PrimaryPackagingMstID == mst.PrimaryPackagingMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.PrimaryPackagingDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            fdDtl.PrimaryPackagingMstID = mst.PrimaryPackagingMstID;
                            db.PrimaryPackagingDtls.Add(fdDtl);
                            db.SaveChanges();

                            _adt.InsertAudit("frmPrimaryPackaging", "PrimaryPackagingDtl", IUMode, mst.ProjectNo, fdDtl.PrimaryPackagingDtlID);
                        }
                    }
                    else
                    {
                        return false;
                    }
                }
                catch
                {
                    // ignored
                }
            }
            return true;
        }

        public object GetPrimaryPackagingMstList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var mstList = (from m in db.PrimaryPackagingMsts
                               join p in db.VW_ProductInfo on m.ProjectNo equals p.ProjectNo
                               join r in db.EmpProjectMappings on m.ProjectNo equals r.ProjectNo
                               where r.EmployeeID == empId
                               orderby m.ProjectNo descending
                               select new
                               {
                                   m.PrimaryPackagingMstID,
                                   m.ProjectNo,
                                   p.GenericStrength,
                                   TherapeuticClass = p.TherapeuticName,
                                   DosageForm = p.DosageName,
                                   m.ArtworkStartDate,
                                   m.ArtworkEndDate,
                                   m.InformToOtherDate,
                                   m.ApprovalDate,
                                   m.ArtworkRemarks,
                                   m.Remarks
                               }).ToList();

                return mstList;
            }
        }

        public object GetPrimaryPackagingDtlList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from m in db.PrimaryPackagingMsts
                               join d in db.PrimaryPackagingDtls on m.PrimaryPackagingMstID equals d.PrimaryPackagingMstID
                               where m.PrimaryPackagingMstID == mstId
                               select new
                               {
                                   d.PrimaryPackagingMstID,
                                   d.PrimaryPackagingDtlID,
                                   d.Type,
                                   d.PrinterName,
                                   d.OutputToPrinter,
                                   d.MachineProofStatus,
                                   d.ETADate,
                                   d.DeliveryDate
                               }).ToList();

                return dtlList;
            }
        }

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from vp in db.VW_ProductInfo
                            join u in db.PrimaryPackagingMsts on vp.ProjectNo equals u.ProjectNo
                            join pa in db.ProjectApprovalMsts on vp.ProjectNo equals pa.ProjectNo
                            join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                            join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                            join r in db.EmpProjectMappings on u.ProjectNo equals r.ProjectNo
                            where r.EmployeeID == empId
                            select new
                            {
                                vp.ProjectNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.TherapeuticName,
                                vp.Department,
                                co.CompanyName,
                                cu.CompUnitName
                            }).Distinct().ToList();

                return list;
            }
        }

        public object PrimaryPackagingForReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_PrimaryPackaging
                             where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.ProjectNo,
                                 vr.GenericStrength,
                                 vr.DosageName,
                                 vr.TherapeuticName,
                                 vr.CompanyName,
                                 vr.CompUnitName,
                                 vr.ArtworkDuration,
                                 vr.ArtworkRemarks,
                                 vr.ApprovalDuration,
                                 vr.Remarks,
                                 vr.PackagingBy,
                                 vr.EmployeeName,
                                 vr.PrinterName,
                                 vr.OutputToPrinter,
                                 vr.MachineProofStatus,
                                 vr.ETADate,
                                 vr.DeliveryDate,
                                 vr.Type
                             }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return pList;
            }
        }
    }
}