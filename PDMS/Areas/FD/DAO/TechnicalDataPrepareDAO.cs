using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class TechnicalDataPrepareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.ReviewAnnexures select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName,
                                          pa.Department
                                      }).ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertTechnicalDataPrepare(FDTechnicalDataPrepare fDTechnicalDataPrepare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (fDTechnicalDataPrepare != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDTechnicalDataPrepare.PreparedBy = empID;
                        obj.FDTechnicalDataPrepares.Add(fDTechnicalDataPrepare);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = fDTechnicalDataPrepare.TechnicalDataPrepareID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmTechnicalDataPrepare", "FDTechnicalDataPrepare", IUMode, fDTechnicalDataPrepare.ProjectNo, fDTechnicalDataPrepare.TechnicalDataPrepareID);

                        var minDate = obj.FDTechnicalDataPrepares.Where(x => x.ProjectNo == fDTechnicalDataPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.FDTechnicalDataPrepares
                                            where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.FDTechnicalDataPrepares.Where(x => x.ProjectNo == fDTechnicalDataPrepare.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;
                        string status = "";

                        var beforePVCount = (from a in obj.FDTechnicalDataPrepares
                                             where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                             && a.EndDate != null && a.Type == "Before PV Batch"
                                             select a.ProjectNo).Count();

                        var afterPVCount = (from a in obj.FDTechnicalDataPrepares
                                            where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                            && a.EndDate != null && a.Type == "After PV Batch"
                                            select a.ProjectNo).Count();
                        var beforePOCount = (from a in obj.FDTechnicalDataPrepares
                                             where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                             && a.EndDate != null && a.Type == "Before PO Batch"
                                             select a.ProjectNo).Count();

                        var afterPOCount = (from a in obj.FDTechnicalDataPrepares
                                            where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                            && a.EndDate != null && a.Type == "After PO Batch"
                                            select a.ProjectNo).Count();
                        if (beforePVCount > 0 && afterPVCount > 0 && beforePOCount > 0 && afterPOCount > 0)
                        {
                            status = "Complete";
                        }
                        else if (beforePVCount > 0 && afterPVCount == 0 && beforePOCount == 0 && afterPOCount == 0)
                        {
                            status = "Before PV Technical Data Complete";
                        }
                        else if (afterPVCount > 0 && beforePVCount == 0 && beforePOCount == 0 && afterPOCount == 0)
                        {
                            status = "After PV Technical Data Complete";
                        }
                        else if (afterPVCount == 0 && beforePVCount == 0 && beforePOCount > 0 && afterPOCount == 0)
                        {
                            status = "Before PO Technical Data Complete";
                        }
                        else if (afterPVCount == 0 && beforePVCount == 0 && beforePOCount == 0 && afterPOCount > 0)
                        {
                            status = "After PO Technical Data Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDTechnicalDataPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, fDTechnicalDataPrepare.TechnicalDataPrepareID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public bool UpdateTechnicalDataPrepare(FDTechnicalDataPrepare fDTechnicalDataPrepare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDTechnicalDataPrepare != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDTechnicalDataPrepares.Attach(fDTechnicalDataPrepare);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDTechnicalDataPrepare.PreparedBy = empID;
                        var entry = db.Entry(fDTechnicalDataPrepare);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDTechnicalDataPrepare.TechnicalDataPrepareID.ToString();

                        _adt.InsertAudit("frmTechnicalDataPrepare", "FDTechnicalDataPrepare", IUMode, fDTechnicalDataPrepare.ProjectNo, fDTechnicalDataPrepare.TechnicalDataPrepareID);

                        var minDate = db.FDTechnicalDataPrepares.Where(x => x.ProjectNo == fDTechnicalDataPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.FDTechnicalDataPrepares
                                            where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.FDTechnicalDataPrepares.Where(x => x.ProjectNo == fDTechnicalDataPrepare.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;
                        string status = "";

                        var beforePVCount = (from a in db.FDTechnicalDataPrepares
                                             where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                             && a.EndDate != null && a.Type == "Before PV Batch"
                                             select a.ProjectNo).Count();

                        var afterPVCount = (from a in db.FDTechnicalDataPrepares
                                            where a.ProjectNo == fDTechnicalDataPrepare.ProjectNo
                                            && a.EndDate != null && a.Type == "After PV Batch"
                                            select a.ProjectNo).Count();

                        if (beforePVCount > 0 && afterPVCount > 0)
                        {
                            status = "Complete";
                        }
                        else if (beforePVCount > 0 && afterPVCount == 0)
                        {
                            status = "Before PV Technical Data Complete";
                        }
                        else if (afterPVCount > 0 && beforePVCount == 0)
                        {
                            status = "After PV Technical Data Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDTechnicalDataPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, fDTechnicalDataPrepare.TechnicalDataPrepareID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public object GetTechnicalDataPrepareList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var technicalDataPrepareList = (from a in db.FDTechnicalDataPrepares
                                                join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                                join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                                where r.EmployeeID == empId
                                                orderby a.ProjectNo descending
                                                select new
                                                {
                                                    a.TechnicalDataPrepareID,
                                                    a.ProjectNo,
                                                    b.GenericStrength,
                                                    b.DosageForm,
                                                    b.DosageName,
                                                    b.TherapeuticName,
                                                    b.Department,
                                                    a.Type,
                                                    a.StartDate,
                                                    a.EndDate,
                                                    a.Remarks
                                                }).ToList().OrderByDescending(x => x.ProjectNo);
                return technicalDataPrepareList;
            }
        }

        public string GetDuplicateTechData(string projectNo, string techDataType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.FDTechnicalDataPrepares
                            where a.ProjectNo == projectNo
                            && a.Type == techDataType
                            select a.ProjectNo).Count();

                string countTechDataType = slno.ToString();
                return countTechDataType;
            }
        }
    }
}