using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class ItemTestingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductInfo
                            join b in db.MicroItemSamplings on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.MicroItemTestingMsts where x.ItemTypeCode == b.ItemTypeCode && x.ItemName == b.ItemName select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId

                            select new
                            {
                                a.ProjectNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName,
                                a.Department
                            }).Distinct().ToList();

                return list;
            }
        }

        public object GetItemList(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var ItemList = (from a in db.MicroItemSamplings
                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                join c in db.MicroItemSpecStpPrepares on a.ProjectNo equals c.ProjectNo
                                where !(from x in db.MicroItemTestingMsts select x.QAControlNo).Contains(a.QAControlNo)
                                && a.ProjectNo == ProjectNo
                                select new
                                {
                                    a.ItemName,
                                    a.ItemTypeCode,
                                    b.ItemTypeName,
                                    a.QAControlNo
                                }).Distinct().ToList();
                return ItemList;
            }
        }

        public bool InsertOrUpdateData(MicroItemTestingMst Mst, List<MicroItemTestingDtl> Dtl, string formName, string deptName)
        {
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";

            if (Mst.TestingMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        int trialNo = (from a in obj.MicroItemTestingMsts
                                       select a.ProjectNo).Count();
                        Mst.TrialNo = trialNo + 1;

                        Mst.TestedBy = userId.ToString();
                        obj.MicroItemTestingMsts.Add(Mst);
                        obj.SaveChanges();
                        MaxID = Mst.TestingMstID.ToString();
                        isTrue = true;
                        MaxCode = Mst.TrialNo.ToString();

                        _adt.InsertAudit("frmItemTesting", "MicroItemTestingMst", IUMode, Mst.ProjectNo, userId);

                        int Status1 = (from a in obj.MicroItemTestingMsts
                                       where a.ProjectNo == Mst.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in obj.MicroItemSamplings
                                       where a.ProjectNo == Mst.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (Mst.EndDate != null)
                        {
                            status = Status1 + " Item(s) testing complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(Mst.ProjectNo, "", formName, deptName, Mst.StartDate, Mst.EndDate, status, userId.ToString(), Mst.TestingMstID);
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }
                        else
                        {
                            isTrue = false;
                        }
                    }
                }
            }
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.MicroItemTestingMsts.Attach(Mst);
                        var entry = db.Entry(Mst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.QAControlNo).IsModified = true;
                        entry.Property(e => e.TrialNo).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = true;
                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.ResultShareDate).IsModified = true;
                        entry.Property(e => e.ResultStatus).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.TestedBy).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        MaxID = Mst.TestingMstID.ToString();
                        MaxCode = Mst.TrialNo.ToString();
                        _adt.InsertAudit("frmItemTesting", "MicroItemTestingMst", IUMode, Mst.ProjectNo, userId);

                        int Status1 = (from a in db.MicroItemTestingMsts
                                       where a.ProjectNo == Mst.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in db.MicroItemSamplings
                                       where a.ProjectNo == Mst.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (Mst.EndDate != null)
                        {
                            status = Status1 + " Item(s) testing complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(Mst.ProjectNo, "", formName, deptName, Mst.StartDate, Mst.EndDate, status, userId.ToString(), Mst.TestingMstID);

                        isTrue = true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                        else
                        {
                            isTrue = false;
                        }
                    }
                }
            }

            if (isTrue)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var x = (from y in obj.MicroItemTestingDtls
                                 where y.TestingMstID == Mst.TestingMstID
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            obj.MicroItemTestingDtls.RemoveRange(x);
                            obj.SaveChanges();
                        }
                        if (Dtl != null)
                        {
                            foreach (var Rec in Dtl)
                            {
                                Rec.TestingMstID = Mst.TestingMstID;
                                obj.MicroItemTestingDtls.Add(Rec);
                                obj.SaveChanges();
                            }
                        }
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                        else
                        {
                            isTrue = false;
                        }
                    }
                }
            }

            return isTrue;
        }

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.MicroItemTestingMsts
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.ItemTypeInfoes on a.ItemTypeCode equals c.ItemTypeCode
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join x in db.MicroItemDocumentations on a.ProjectNo equals x.ProjectNo into leftJoin
                            from x in leftJoin.DefaultIfEmpty()
                            where e.EmployeeID == empId
                            select new
                            {
                                a.TestingMstID,
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                                b.Department,
                                a.QAControlNo,
                                a.TrialNo,
                                a.ItemTypeCode,
                                c.ItemTypeName,
                                a.ItemName,
                                a.ResultShareDate,
                                a.ResultStatus,
                                a.TestedBy,
                                a.StartDate,
                                a.EndDate,
                                a.Remarks,
                                DocumentationID = (int?)x.DocumentationID
                            }).Distinct().ToList();
                return list;
            }
        }

        internal object SearchDtl(string TestingMstID)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intTestingMstID = Convert.ToInt32(TestingMstID);

                var list = (from b in db.MicroItemTestingDtls
                            where b.TestingMstID == intTestingMstID
                            select new
                            {
                                b.Slno,
                                b.ParameterName,
                                b.Specification,
                                b.Result,
                            }).ToList();

                return list;
            }
        }

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from vp in db.VW_ProductInfo
                            join u in db.MicroItemSamplings on vp.ProjectNo equals u.ProjectNo
                            join t in db.MicroItemTestingMsts on u.ProjectNo equals t.ProjectNo
                            join pa in db.ProjectApprovalMsts on vp.ProjectNo equals pa.ProjectNo
                            join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                            join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                            join e in db.EmpProjectMappings on u.ProjectNo equals e.ProjectNo
                            where u.QAControlNo == t.QAControlNo && u.ItemTypeCode == t.ItemTypeCode && u.ItemName == t.ItemName && e.EmployeeID == empId
                            select new
                            {
                                u.ProjectNo,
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

        public object ItemAnalysisStMicForReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_ItemAnalysisSTMic
                             where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.ProjectNo,
                                 vr.GenericStrength,
                                 vr.DosageName,
                                 vr.TherapeuticName,
                                 vr.CompanyName,
                                 vr.CompUnitName,
                                 vr.QAControlNo,
                                 vr.ItemName,
                                 vr.ItemTypeName,
                                 vr.SamplingStatus,
                                 vr.TestingStatus,
                                 vr.DocumentationStatus,
                                 vr.FinalizeStatus,
                                 vr.ValidationStatus
                                 //vr.QAResult
                             }).Distinct().ToList().OrderBy(x => x.QAControlNo);

                return pList;
            }
        }
    }
}