using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class MaterialRequisitionDAO : ReturnData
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
                                      && !(from a in db.PMDMaterialRequisitions select a.ProjectNo).Contains(pa.ProjectNo)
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

        public bool InsertMaterialRequisition(PMDMaterialRequisition pMDMaterialRequisition, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMDMaterialRequisition != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.PMDMaterialRequisitions.Add(pMDMaterialRequisition);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = pMDMaterialRequisition.MaterialRequisitionID.ToString();

                        _adt.InsertAudit("frmMaterialRequisition", "PMDMaterialRequisition", IUMode, pMDMaterialRequisition.ProjectNo, pMDMaterialRequisition.MaterialRequisitionID);

                        if (pMDMaterialRequisition.ReceiveDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Inomplete";
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDMaterialRequisition.ProjectNo, "", formName, deptName, pMDMaterialRequisition.RequisitionDate, pMDMaterialRequisition.ReceiveDate, _status, enteredBy, pMDMaterialRequisition.MaterialRequisitionID);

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

        public bool UpdateMaterialRequisition(PMDMaterialRequisition pMDMaterialRequisition, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMDMaterialRequisition != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDMaterialRequisitions.Attach(pMDMaterialRequisition);
                        var entry = db.Entry(pMDMaterialRequisition);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.RequisitionDate).IsModified = true;
                        entry.Property(e => e.ReceiveDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDMaterialRequisition.MaterialRequisitionID.ToString();

                        _adt.InsertAudit("frmMaterialRequisition", "PMDMaterialRequisition", IUMode, pMDMaterialRequisition.ProjectNo, pMDMaterialRequisition.MaterialRequisitionID);

                        if (pMDMaterialRequisition.ReceiveDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Inomplete";
                        }
                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDMaterialRequisition.ProjectNo, "", formName, deptName, pMDMaterialRequisition.RequisitionDate, pMDMaterialRequisition.ReceiveDate, _status, enteredBy, pMDMaterialRequisition.MaterialRequisitionID);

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

        public object GetMaterialRequisitionList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var materialRequisitionList = (from a in db.PMDMaterialRequisitions
                                               join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                               join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                               where r.EmployeeID == empId
                                               orderby a.ProjectNo descending
                                               select new
                                               {
                                                   a.MaterialRequisitionID,
                                                   a.ProjectNo,
                                                   b.GenericStrength,
                                                   b.DosageName,
                                                   b.TherapeuticName,
                                                   a.RequisitionDate,
                                                   a.ReceiveDate,
                                                   a.Remarks
                                               }).ToList().OrderByDescending(x => x.ProjectNo);
                return materialRequisitionList;
            }
        }
    }
}