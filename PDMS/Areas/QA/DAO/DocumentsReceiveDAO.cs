using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.QA.DAO
{
    public class DocumentsReceiveDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string deptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProjectList = (from pa in db.TSDSendDocumentsMsts
                                      join pm in db.VW_ProductProposal on pa.ProjectNo equals pm.ProjectNo
                                      join i in db.ItemTypeInfoes on pa.ItemTypeCode equals i.ItemTypeCode
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from a in db.DocumentsReceiveMsts where pa.ProjectNo == a.ProjectNo && a.ReceiveDepartmentCode == deptCode select a.ItemName).Contains(pa.ItemName)
                                      where pa.DepartmentCode == deptCode
                                      && r.EmployeeID == empId
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.SendDocMstID,
                                          pa.SendBy,
                                          pa.DepartmentCode,
                                          pm.ApprovedDate,
                                          pm.GenericStrength,
                                          pm.DosageName,
                                          pm.TherapeuticName,
                                          pm.Department,
                                          pa.ItemTypeCode,
                                          i.ItemTypeName,
                                          pa.ItemName
                                      }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public object GetSendDocList(string ProjectNo, string ItemName, string SendNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int mstID = Convert.ToInt32(SendNo);

                var vReceiveDate = DateTime.Now.ToString(string.Format("dd/MM/yyyy"));

                var SendDocList = (from pa in db.TSDSendDocumentsMsts
                                   join pm in db.TSDSendDocumentsDtls on pa.SendDocMstID equals pm.SendDocMstID
                                   where pa.ProjectNo == ProjectNo && pa.ItemName == ItemName && pa.SendDocMstID == mstID
                                   //&& !(from a in db.DocumentsReceiveMsts where pa.ProjectNo == a.ProjectNo  && pa.SendDocMstID == pa.SendDocMstID select a.ItemName).Contains(pa.ItemName)
                                   select new
                                   {
                                       pa.ProjectNo,
                                       pm.DocTrackCode,
                                       pm.DocumentsName,
                                       pm.SendDate,
                                       ReceiveDate = vReceiveDate,
                                       pa.ItemName
                                   }
                    ).ToList().OrderByDescending(x => x.ProjectNo);
                return SendDocList;
            }
        }

        public bool SaveDocumentsReceive(DocumentsReceiveMst mst, List<DocumentsReceiveDtl> dtls, string formName, string deptName)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string deptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            string status = "";

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.DocumentsReceiveMstID == 0)
                    {
                        mst.ReceivedBy = userId.ToString();
                        mst.ReceiveDepartmentCode = deptCode;
                        db.DocumentsReceiveMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.DocumentsReceiveMsts.Where(w => w.DocumentsReceiveMstID == mst.DocumentsReceiveMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.DocumentsReceiveMstID.ToString();

                    _adt.InsertAudit("frmDocumentsReceive", "DocumentsReceiveMst", IUMode, mst.ProjectNo, mst.DocumentsReceiveMstID);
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
                    var del = (from y in db.DocumentsReceiveDtls
                               where y.DocumentsReceiveMstID == mst.DocumentsReceiveMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.DocumentsReceiveDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            fdDtl.DocumentsReceiveMstID = mst.DocumentsReceiveMstID;
                            db.DocumentsReceiveDtls.Add(fdDtl);
                            db.SaveChanges();
                        }
                    }
                    else
                    {
                        return false;
                    }

                    //document status find//

                    var minDate = (from a in db.DocumentsReceiveDtls
                                   join m in db.DocumentsReceiveMsts on a.DocumentsReceiveMstID equals m.DocumentsReceiveMstID
                                   where m.ProjectNo == mst.ProjectNo
                                   && m.ReceiveDepartmentCode == deptCode
                                   select a.ReceiveDate).Min();

                    var maxDate = (from a in db.DocumentsReceiveDtls
                                   join m in db.DocumentsReceiveMsts on a.DocumentsReceiveMstID equals m.DocumentsReceiveMstID
                                   where m.ProjectNo == mst.ProjectNo
                                   && m.ReceiveDepartmentCode == deptCode
                                   select a.ReceiveDate).Max();

                    var enteredBy = userId.ToString();

                    var sendDocCount = (from a in db.TSDSendDocumentsMsts
                                        join b in db.TSDSendDocumentsDtls on a.SendDocMstID equals b.SendDocMstID
                                        where a.DepartmentCode == deptCode && a.ProjectNo == mst.ProjectNo
                                        select b.SendDocDtlID).Count();

                    var receiveDocCount = (from a in db.DocumentsReceiveDtls
                                           join m in db.DocumentsReceiveMsts on a.DocumentsReceiveMstID equals m.DocumentsReceiveMstID
                                           where m.ProjectNo == mst.ProjectNo
                                           && m.ReceiveDepartmentCode == deptCode
                                           select a.DocumentsReceiveDtlID).Count();

                    if (sendDocCount == receiveDocCount)
                    {
                        status = "Complete";
                    }
                    else
                    {
                        status = "Incomplete";
                    }

                    var departmentName = (from d in db.DepartmentInfoes
                                          where d.DepartmentCode == deptCode
                                          select new { d.ShortName }).FirstOrDefault();

                    string name = departmentName.ShortName;

                    DateTime fromDate = DateTime.ParseExact(minDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                    DateTime toDate = DateTime.ParseExact(maxDate, "d/M/yyyy", CultureInfo.InvariantCulture);

                    _adt.InsertProjectDeptActivityStatus(mst.ProjectNo, "", formName, name, fromDate, toDate, status, enteredBy, mst.DocumentsReceiveMstID);
                }
                catch
                {
                    // ignored
                }
            }

            return true;
        }

        public object GetDocReceiveMstList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string deptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var dtlList = (from m in db.DocumentsReceiveMsts
                               join p in db.VW_ProductProposal on m.ProjectNo equals p.ProjectNo
                               join c in db.ItemTypeInfoes on m.ItemTypeCode equals c.ItemTypeCode
                               join dp in db.DepartmentInfoes on m.ReceiveDepartmentCode equals dp.DepartmentCode
                               join r in db.EmpProjectMappings on m.ProjectNo equals r.ProjectNo
                               where m.ReceiveDepartmentCode == deptCode
                               && r.EmployeeID == empId
                               select new
                               {
                                   m.DocumentsReceiveMstID,
                                   m.SendDocMstID,
                                   m.ItemTypeCode,
                                   c.ItemTypeName,
                                   m.ProjectNo,
                                   p.GenericStrength,
                                   p.Department,
                                   TherapeuticClass = p.TherapeuticName,
                                   DosageForm = p.DosageName,
                                   m.ReceiveDepartmentCode,
                                   dp.DepartmentName,
                                   m.ItemName,
                                   m.Remarks
                               }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return dtlList;
            }
        }

        public object GetDocReceiveDtlList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from m in db.DocumentsReceiveMsts
                               join d in db.DocumentsReceiveDtls on m.DocumentsReceiveMstID equals d.DocumentsReceiveMstID
                               join c in db.ItemTypeInfoes on m.ItemTypeCode equals c.ItemTypeCode
                               where m.DocumentsReceiveMstID == mstId
                               select new
                               {
                                   d.DocumentsReceiveMstID,
                                   d.DocumentsReceiveDtlID,
                                   m.ItemTypeCode,
                                   c.ItemTypeName,
                                   m.ProjectNo,
                                   d.DocumentsName,
                                   d.DocTrackCode,
                                   d.SlNo,
                                   d.SendDate,
                                   d.ReceiveDate,
                                   d.Remarks,
                                   m.ItemName
                               }).ToList();

                return dtlList;
            }
        }

        public object GetPendingDocList(string ProjectNo, string ItemName, String MstID)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int mstID = Convert.ToInt32(MstID);
                var PendingList = (from a in db.TSDSendDocumentsMsts
                                   join b in db.TSDSendDocumentsDtls on a.SendDocMstID equals b.SendDocMstID
                                   where a.ProjectNo == ProjectNo && a.SendDocMstID == mstID
                                   && a.ItemName == ItemName
                                   && !(from m in db.DocumentsReceiveMsts
                                        join d in db.DocumentsReceiveDtls on m.DocumentsReceiveMstID equals d.DocumentsReceiveMstID
                                        where m.ProjectNo == ProjectNo && m.SendDocMstID == mstID && m.ItemName == ItemName
                                        select d.DocumentsName).Contains(b.DocumentsName)

                                   select new
                                   {
                                       a.ProjectNo,
                                       a.SendDocMstID,
                                       b.DocumentsName,
                                       b.DocTrackCode,
                                       b.SendDate
                                   }).ToList();
                return PendingList;
            }
        }
    }
}