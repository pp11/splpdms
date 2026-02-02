using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_V.DAO
{
    public class DocCollectDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join p in db.FDSendValidationRequests on pa.ProjectNo equals p.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from a in db.AdlValidationDocCollects where a.TestReqNo == p.ValidationReqNo select a.ProjectNo).Contains(pa.ProjectNo)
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
                                          pa.Department,
                                          p.ValidateReqDate,
                                          p.ValidationReqNo
                                      }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertDocCollect(AdlValidationDocCollect adlValidationDocCollect, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (adlValidationDocCollect != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        adlValidationDocCollect.CollectBy = empId;
                        adlValidationDocCollect.DocCollectDate = DateTime.Now;
                        obj.AdlValidationDocCollects.Add(adlValidationDocCollect);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = adlValidationDocCollect.DocCollectID.ToString();

                        _adt.InsertAudit("frmDocCollect", "AdlValidationDocCollect", IUMode, adlValidationDocCollect.ProjectNo, adlValidationDocCollect.DocCollectID);

                        var minDate = obj.AdlValidationDocCollects.Where(x => x.ProjectNo == adlValidationDocCollect.ProjectNo).Min(s => s.DocCollectDate);
                        var maxDate = obj.AdlValidationDocCollects.Where(x => x.ProjectNo == adlValidationDocCollect.ProjectNo).Max(s => s.DocCollectDate);

                        int status2 = (from a in obj.FDSendValidationRequests
                                       where a.ProjectNo == adlValidationDocCollect.ProjectNo
                                       select a.ValidationReqNo).Distinct().Count();

                        int status1 = (from a in obj.AdlValidationDocCollects
                                       where a.ProjectNo == adlValidationDocCollect.ProjectNo
                                       select a.TestReqNo).Distinct().Count();

                        var status = "";

                        if (adlValidationDocCollect.DocCollectDate != null)
                        {
                            status = status1 + " Document(s) collection out of " + status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlValidationDocCollect.ProjectNo, "", formName, deptName, minDate, maxDate, status, empId, adlValidationDocCollect.DocCollectID);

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

        public bool UpdateDocCollect(AdlValidationDocCollect adlValidationDocCollect, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (adlValidationDocCollect != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlValidationDocCollects.Attach(adlValidationDocCollect);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlValidationDocCollect.CollectBy = empId;
                        var entry = db.Entry(adlValidationDocCollect);

                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.DocCollectDate).IsModified = false;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = adlValidationDocCollect.DocCollectID.ToString();

                        _adt.InsertAudit("frmDocCollect", "AdlValidationDocCollect", IUMode, adlValidationDocCollect.ProjectNo, adlValidationDocCollect.DocCollectID);

                        var minDate = db.AdlValidationDocCollects.Where(x => x.ProjectNo == adlValidationDocCollect.ProjectNo).Min(s => s.DocCollectDate);
                        var maxDate = db.AdlValidationDocCollects.Where(x => x.ProjectNo == adlValidationDocCollect.ProjectNo).Max(s => s.DocCollectDate);

                        int status2 = (from a in db.FDSendValidationRequests
                                       where a.ProjectNo == adlValidationDocCollect.ProjectNo
                                       select a.ValidationReqNo).Distinct().Count();

                        int status1 = (from a in db.AdlValidationDocCollects
                                       where a.ProjectNo == adlValidationDocCollect.ProjectNo
                                       select a.TestReqNo).Distinct().Count();

                        var status = "";

                        if (adlValidationDocCollect.DocCollectDate != null)
                        {
                            status = status1 + " Document(s) collection out of " + status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlValidationDocCollect.ProjectNo, "", formName, deptName, minDate, maxDate, status, empId, adlValidationDocCollect.DocCollectID);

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

        public object GetDocCollectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var docCollectList = (from a in db.AdlValidationDocCollects
                                      join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                      join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                      where r.EmployeeID == empId
                                      orderby a.ProjectNo descending
                                      select new
                                      {
                                          a.DocCollectID,
                                          a.ProjectNo,
                                          b.GenericStrength,
                                          b.DosageForm,
                                          b.DosageName,
                                          b.TherapeuticName,
                                          b.Department,
                                          a.DocCollectDate,
                                          a.TestReqDate,
                                          a.TestReqNo,
                                          a.Remarks
                                      }).ToList();
                return docCollectList;
            }
        }
    }
}