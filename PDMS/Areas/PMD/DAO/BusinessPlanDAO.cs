using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class BusinessPlanDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from a in db.AdlStabilityStudyMsts select a.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.PMDBusinessPlans select a.ProjectNo).Contains(pa.ProjectNo)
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
                                      }).ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertBusinessPlan(PMDBusinessPlan pMdBusinessPlan, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMdBusinessPlan != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.PMDBusinessPlans.Add(pMdBusinessPlan);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = pMdBusinessPlan.BusinessPlanID.ToString();

                        _adt.InsertAudit("frmBusinessPlan", "BusinessPlan", IUMode, pMdBusinessPlan.ProjectNo, pMdBusinessPlan.BusinessPlanID);

                        _status = pMdBusinessPlan.EndDate != null ? "Complete" : "Inomplete";

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMdBusinessPlan.ProjectNo, "", formName, deptName, pMdBusinessPlan.StartDate, pMdBusinessPlan.EndDate, _status, enteredBy, pMdBusinessPlan.BusinessPlanID);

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

        public bool UpdateBusinessPlan(PMDBusinessPlan pMDBusinessPlan, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMDBusinessPlan != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDBusinessPlans.Attach(pMDBusinessPlan);
                        var entry = db.Entry(pMDBusinessPlan);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDBusinessPlan.BusinessPlanID.ToString();

                        _adt.InsertAudit("frmBusinessPlan", "BusinessPlan", IUMode, pMDBusinessPlan.ProjectNo, pMDBusinessPlan.BusinessPlanID);

                        if (pMDBusinessPlan.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Inomplete";
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDBusinessPlan.ProjectNo, "", formName, deptName, pMDBusinessPlan.StartDate, pMDBusinessPlan.EndDate, _status, enteredBy, pMDBusinessPlan.BusinessPlanID);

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

        public object GetBusinessPlanList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var businessPlanList = (from a in db.PMDBusinessPlans
                                        join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                        join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                        where r.EmployeeID == empId
                                        orderby a.ProjectNo descending
                                        select new
                                        {
                                            a.BusinessPlanID,
                                            a.ProjectNo,
                                            b.GenericStrength,
                                            b.DosageName,
                                            b.TherapeuticName,
                                            a.StartDate,
                                            a.EndDate,
                                            a.Remarks
                                        }).ToList().OrderByDescending(x => x.ProjectNo);
                return businessPlanList;
            }
        }
    }
}