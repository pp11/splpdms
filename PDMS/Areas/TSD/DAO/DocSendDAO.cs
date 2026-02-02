using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class DocSendDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetItemDetailsByItemTypeCode(string itemTypeCode, string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(itemTypeCode);

                var itemDetailsByItemTypeCode =
                    (from p in db.VW_ProjectWiseItemList
                     where p.ItemTypeCode == intItemTypeCode && p.ProjectNo == projectNo
                     orderby p.ProjectNo, p.ItemTypeCode, p.ItemTypeCode
                     select new
                     {
                         p.ItemTypeCode,
                         p.ItemName
                     }).Distinct().ToList();
                return itemDetailsByItemTypeCode;
            }
        }

        public object GetProjectList()
        {
            //int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var AllProjectList = (from pa in db.ProjectApprovalMsts
                                      join pm in db.ProposalMsts on pa.ProposalNo equals pm.ProposalNo
                                      join d in db.DosageFormInfoes on pm.DosageForm equals d.DosageCode
                                      join t in db.TherapeuticInfoes on pm.TherapeuticClass equals t.TherapeuticCode
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      //where (from c in db.FDPreformulationStudies select c.ProjectNo).Contains(pa.ProjectNo) && pa.ApprovalStatus == "Approved"
                                      //&& !(from a in db.FDDesignOfExperiments select a.ProjectNo).Contains(pa.ProjectNo)
                                      where r.EmployeeID == empId
                                      select new
                                      {
                                          pa.ProjectNo,
                                          //pm.ApprovalDate,
                                          pm.GenericStrength,
                                          pm.DosageForm,
                                          d.DosageName,
                                          t.TherapeuticName,
                                          pm.Department
                                      }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public bool SaveDocSend(TSDSendDocumentsMst mst, List<TSDSendDocumentsDtl> dtls, string formName, string deptName)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.SendDocMstID == 0)
                    {
                        mst.SendBy = userId.ToString();
                        db.TSDSendDocumentsMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.TSDSendDocumentsMsts.Where(w => w.SendDocMstID == mst.SendDocMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                            item.DepartmentCode = mst.DepartmentCode;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.SendDocMstID.ToString();

                    _adt.InsertAudit("frmDocSend", "TSDSendDocumentsMst", IUMode, mst.ProjectNo, mst.SendDocMstID);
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
                    var del = (from y in db.TSDSendDocumentsDtls
                               where y.SendDocMstID == mst.SendDocMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.TSDSendDocumentsDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            if (String.IsNullOrEmpty(fdDtl.DocTrackCode))
                            {
                                Random rnd = new Random();

                                int rndNo = rnd.Next(1, 100000);

                                fdDtl.DocTrackCode = mst.SendDocMstID + "_" + DateTime.Now.ToString("ddMMyyhhmmssfff") + rndNo;
                            }

                            fdDtl.SendDocMstID = mst.SendDocMstID;
                            db.TSDSendDocumentsDtls.Add(fdDtl);
                            db.SaveChanges();
                            //  fdDtl.DocTrackCode = "";

                            // Start Activity Status Info

                            var qMinDate = (from a in db.TSDSendDocumentsMsts
                                            join b in db.TSDSendDocumentsDtls on a.SendDocMstID equals b.SendDocMstID
                                            where a.ProjectNo == mst.ProjectNo
                                            select b.SendDate).Min();
                            DateTime fMinDate = DateTime.ParseExact(qMinDate, "d/M/yyyy", CultureInfo.InvariantCulture);

                            var qMaxDate = (from a in db.TSDSendDocumentsMsts
                                            join b in db.TSDSendDocumentsDtls on a.SendDocMstID equals b.SendDocMstID
                                            where a.ProjectNo == mst.ProjectNo
                                            select b.SendDate).Max();
                            DateTime fMaxDate = DateTime.ParseExact(qMaxDate, "d/M/yyyy", CultureInfo.InvariantCulture);

                            var status = "";
                            var ApprovalStatus = "";

                            var DepList = (from a in db.TSDSendDocumentsMsts
                                           join b in db.DepartmentInfoes on a.DepartmentCode equals b.DepartmentCode
                                           where a.ProjectNo == mst.ProjectNo
                                           select new
                                           {
                                               b.ShortName,
                                           }).ToList().Distinct();

                            if (DepList.Count() > 0)
                            {
                                foreach (var item in DepList)
                                {
                                    if (status == "")
                                    {
                                        status = item.ShortName;
                                    }
                                    else
                                    {
                                        status = status + ',' + item.ShortName;
                                    }
                                }

                                ApprovalStatus = "Document Send To : " + " " + status;
                            }
                            else
                            {
                                ApprovalStatus = "Document(s) Not Send. ";
                            }

                            _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, fMinDate, fMaxDate, ApprovalStatus, userId.ToString(), mst.SendDocMstID);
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

        public object GetDocSendMstList()
        {
            //int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var dtlList = (from m in db.TSDSendDocumentsMsts
                               join p in db.VW_ProductInfo on m.ProjectNo equals p.ProjectNo
                               join c in db.ItemTypeInfoes on m.ItemTypeCode equals c.ItemTypeCode
                               join d in db.DepartmentInfoes on m.DepartmentCode equals d.DepartmentCode
                               select new
                               {
                                   m.SendDocMstID,
                                   m.ItemTypeCode,
                                   c.ItemTypeName,
                                   m.ProjectNo,
                                   p.GenericStrength,
                                   TherapeuticClass = p.TherapeuticName,
                                   DosageForm = p.DosageName,
                                   m.ItemName,
                                   m.DepartmentCode,
                                   d.DepartmentName,
                                   m.Remarks,
                                   p.Department
                               }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return dtlList;
            }
        }

        public object GetDocSendDtlList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from m in db.TSDSendDocumentsMsts
                               join d in db.TSDSendDocumentsDtls on m.SendDocMstID equals d.SendDocMstID
                               join c in db.ItemTypeInfoes on m.ItemTypeCode equals c.ItemTypeCode
                               where m.SendDocMstID == mstId
                               select new
                               {
                                   d.SendDocMstID,
                                   d.SendDocDtlID,
                                   m.ItemTypeCode,
                                   c.ItemTypeName,
                                   m.ProjectNo,
                                   d.DocTrackCode,
                                   d.DocumentsName,
                                   d.SlNo,
                                   d.SendDate,
                                   d.Remarks,
                                   m.ItemName
                               }).ToList();

                return dtlList;
            }
        }

        public int GetDocTrack(string docTrackCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int countNo = (from a in db.DocumentsReceiveDtls
                               where a.DocTrackCode == docTrackCode
                               select a.DocTrackCode).Count();

                return countNo;
            }
        }
    }
}