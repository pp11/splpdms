app.controller("MFRDosageFormAnalysisCtrl", function ($scope, $http, $filter, $timeout) {
    //$scope.EventPerm(47);
    $timeout(function () {
        $scope.EventPerm($scope.frmMFRDosageFormAnalysis.Department == "PMD" ? 47 : $scope.frmMFRDosageFormAnalysis.Department == "IMD" ? 206 : 0);
    }, 10);
    
    $scope.btnSaveValue = "Save";
    $scope.isDisabled = false;
    // $scope.PreparedDate = $.datepicker.formatDate('dd-mm-yy', new Date());
    $scope.MFRDosageFormAnalysisDate = $.datepicker.formatDate('dd/mm/yy', new Date());
    var index = null;
    //*******************GetMFRDosageFormAnalysisList***************************************************//
    $scope.GetMFRDosageFormAnalysisList = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRDosageFormAnalysis/GetMFRDosageFormAnalysisList",
            params: { department: $scope.frmMFRDosageFormAnalysis.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#AllMFRDosageModal').modal('show');
                $scope.gridAllMFRDosageOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        },
            function () {
                toastr.warning("Error Occurred");
            });
    }

    //***** avalable Dosage****************

    $http({
        method: "GET",
        url: MyApp.rootPath + "DosageFormInfo/GetActiveDosageFormList"
    }).then(function (response) {
        $scope.DosageForms = response.data;
    });
    //*******************gridAvailableDosageOptions***************************************************//
    var columnAvailableDosageList = [

        { name: 'DosageCode', displayName: "Dosage Form", visible: false },
        { name: 'DosageName', displayName: "Dosage  Form", visible: true, width: "265" },
        { name: 'StrengthInWorld', displayName: "Strength In World ", visible: true, width: "290" },
        { name: 'StrengthInDomestic', displayName: "Strength In Domestic", visible: true, width: "290" },
        { name: 'Edit Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editGridDosageFormStregthOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Delete Action', displayName: "Action", enableFiltering: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridDosageFormStregthOptionsRow(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.gridAvailableDosageOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnAvailableDosageList
        //rowTemplate: rowAvailableDosageTemplate()
    };

    $scope.showPopUpGridDosageFormStregthOptionsRow = function () {
        $scope.frmDosageFormStregth.DosageFormModal = undefined;
        $scope.StrengthWorldModal = "";
        $scope.StrengthDomesticModal = "";

        index = null;
        $('#DosageFormStregthModal').modal('show');
    };

    $scope.addItemGridDosageFormStregthOptionsRow = function () {
        if (index != null) {
            $scope.gridAvailableDosageOptions.data.splice(index, 1);
        }
        $scope.gridAvailableDosageOptions.data.push({
            DosageCode: $scope.frmDosageFormStregth.DosageFormModal.DosageCode,
            DosageName: $scope.frmDosageFormStregth.DosageFormModal.DosageName,
            StrengthInWorld: $scope.StrengthWorldModal, StrengthInDomestic: $scope.StrengthDomesticModal
        });

        $scope.frmDosageFormStregth.DosageFormModal = undefined;
        $scope.StrengthWorldModal = "";
        $scope.StrengthDomesticModal = "";

        index = null;
        $('#DosageFormStregthModal').modal('hide');
    };

    $scope.editGridDosageFormStregthOptionsRow = function (row) {
        $('#DosageFormStregthModal').modal('show');
        $scope.frmDosageFormStregth.DosageFormModal = row.entity;
        $scope.StrengthWorldModal = row.entity.StrengthInWorld;
        $scope.StrengthDomesticModal = row.entity.StrengthInDomestic;
        index = $scope.gridAvailableDosageOptions.data.indexOf(row.entity);
    };

    $scope.deleteGridDosageFormStregthOptionsRow = function (row) {
        index = $scope.gridAvailableDosageOptions.data.indexOf(row.entity);
        $scope.gridAvailableDosageOptions.data.splice(index, 1);
    };

    //********* Dosge & strength Strategy*******

    $http({
        method: "GET",
        url: MyApp.rootPath + "TherapeuticInfo/GetActiveTherapeuticClassList"
    }).then(function (response) {
        $scope.Therapeutics = response.data;
    });
    //*******************gridDosageStrategyOptions***************************************************//
    var columnDosageStrategyList = [

        { name: 'TherapeuticCode', displayName: "Therapeutic Class", visible: false },
        { name: 'TherapeuticName', displayName: "Therapeutic Class", width: "280" },
        { name: 'DosageForm', displayName: "Dosage Form  ", width: "170" },
        { name: 'Strength', displayName: " Strength ", width: "170" },
        { name: 'Comments', displayName: "Comments", width: "230" },
        { name: 'Action ', displayName: "Action", enableFiltering: false, width: "100", cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-success btn-sm" ng-click="grid.appScope.editGridDosageStrategyOptionsRow(row)"><i class="fa fa-edit"></i>&nbspEdit</button></div>' },
        {
            name: 'Action', displayName: "Action", enableFiltering: false, width: "100",
            cellTemplate: '<div style="text-align:center;position: relative;width:100%;padding:2px 2px 2px 5px;"><button class="btn btn-danger btn-sm" ng-click="grid.appScope.deleteGridDosageStrategyOptionsRow(row)"><i class="fa fa-remove"></i>&nbspDelete</button></div>'
        }
    ];

    $scope.gridDosageStrategyOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDosageStrategyList
        //rowTemplate: rowAvailableDosageTemplate()
    };

    $scope.showPopUpGridDosageStrategyOptionsRow = function () {
        $scope.frmDosageStrategy.TherapeuticClass = undefined;
        $scope.DosageFormModal = "";
        $scope.StrengthModal = "";
        $scope.CommentModal = "";

        index = null;
        $('#DosageStrategyModal').modal('show');
    };

    $scope.addItemGridDosageStrategyOptionsRow = function () {
        if (index != null) {
            $scope.gridDosageStrategyOptions.data.splice(index, 1);
        }
        $scope.gridDosageStrategyOptions.data.push({
            TherapeuticCode: $scope.frmDosageStrategy.TherapeuticClass.TherapeuticCode,
            TherapeuticName: $scope.frmDosageStrategy.TherapeuticClass.TherapeuticName,
            DosageForm: $scope.DosageFormModal,

            Strength: $scope.StrengthModal,
            Comments: $scope.CommentModal
        });

        $scope.frmDosageStrategy.TherapeuticClass = undefined;
        $scope.DosageFormModal = "";
        $scope.StrengthModal = "";
        $scope.CommentModal = "";

        index = null;
        $('#DosageStrategyModal').modal('hide');
    };
    //$scope.addModalItemGridExistingProductOptions = function () {
    //};
    $scope.editGridDosageStrategyOptionsRow = function (row) {
        $('#DosageStrategyModal').modal('show');
        $scope.frmDosageStrategy.TherapeuticClass = row.entity;
        $scope.DosageFormModal = row.entity.DosageForm;
        $scope.StrengthModal = row.entity.Strength;
        $scope.CommentModal = row.entity.Comments;
        index = $scope.gridDosageStrategyOptions.data.indexOf(row.entity);
    };
    $scope.deleteGridDosageStrategyOptionsRow = function (row) {
        index = $scope.gridDosageStrategyOptions.data.indexOf(row.entity);
        $scope.gridDosageStrategyOptions.data.splice(index, 1);
    };

    //*****************Document Upload************

    var columnDocList = [

        { name: 'ID', displayName: "ID", visible: false },
        { name: 'PrNo', displayName: "Proposal No", visible: false },
        { name: 'DocName', displayName: "Document Name", width: "450" },
        { name: 'FileName', displayName: "File Name", visible: false },
        { name: 'Size', displayName: "Size", visible: false },
        { name: 'FilePath', displayName: "FilePath", visible: false },
        { name: ' DownloadAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-success btn-sm" ng-click="grid.appScope.downloadgridDocOptions(row)"><i class="fa fa-download"></i>&nbspDownload</button>', width: "200" },
        { name: ' viewAction ', enableFiltering: false, displayName: "Action", cellTemplate: '<button class="btn btn-primary btn-sm"" ng-click="grid.appScope.viewgridDocOptions(row)"><i class="fa fa-eye"></i>&nbspView</button>', width: "200" },
        {
            name: 'DeleteAction', enableFiltering: false, displayName: "Action",
            cellTemplate: '<button class="btn btn-danger btn-sm" ng-click="grid.appScope.deletegridDocOptions(row)"><i class="fa fa-remove"></i>&nbspRemove</button>', width: "200"
        }
    ];
    $scope.gridDocOptions = {
        enableCellEdit: false,
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        columnDefs: columnDocList
        //rowTemplate: rowDocument()
    };
    $scope.viewgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        //var win = window.open();
        ////win.document.write('<iframe width="560" height="315" src="//www.youtube.com/embed/mTWfqi3-3qU" frameborder="0" allowfullscreen></iframe>')
        //win.document.write('<embed src="' + src + '" width="100%" height="100%">');

        var win = window.open(src, '_blank');
        win.focus();
    }
    $scope.downloadgridDocOptions = function (row) {
        var src = row.entity.FilePath;
        var fileName = row.entity.FileName.split(".pdf");
        $(".bg-light-blue")
            .append(
            '<a role="button" id="download_PDF" href="' + src + '" download="' + fileName[0] + '">Download</a>');
        $('#download_PDF')[0].click();
        $('#download_PDF').remove();

        //var win = window.open();
        //win.document.write('<iframe width="560" height="315" src="//www.youtube.com/embed/mTWfqi3-3qU" frameborder="0" allowfullscreen></iframe>')
        win.document.write('<embed src="' + src + '" width="100%" height="100%">');
    }
    $scope.deletegridDocOptions = function (row) {
        var r = confirm("Do You want to Remove?");
        if (r) {
            var FolderName = 'MFRDosageFormAnalysis';
            var FileName = row.entity.FileName;
            var ID = row.entity.ID;
            var ProposalNo = row.entity.PrNo;
            $http({
                method: "POST",
                url: MyApp.rootPath + "Home/DeleteDoc",
                 params: { FolderName: FolderName, FileName: FileName, ID: ID, PrNo: ProposalNo }
            }).then(function (response) {
                if (response.data.Message != " ") {
                    //$('#TSDProjectWiseVendorInfoModal').modal('show');
                    //$scope.gridDocOptions.data = response.data;
                    toastr.success("Successfully Deleted!");
                    var index = $scope.gridDocOptions.data.indexOf(row.entity);
                    $scope.gridDocOptions.data.splice(index, 1);
                } else {
                    toastr.warning("No Data Found!");
                }
            }, function () {
                toastr.warning("Error Occurred");
            });
        }
    }

    $scope.UploadDocument = function (FolderName, PrNoTxtFldId) {
        var trackNo = '';
        if ($scope.uiID == undefined || $scope.uiID == "") {
            toastr.warning("Upload File: No Saved Data Found!");
            return false;
        } else {
            trackNo = $scope.uiID;
        }
        var prNo = $("#" + PrNoTxtFldId).val();
        var DocName = $("#DocName").val();
        if (DocName == null || DocName == "") {
            toastr.warning("Please Enter File Name");
            return false;
        }
        var fileUpload = $("#DocFile").get(0);
        var files = fileUpload.files;
        var name = files[0].name;

        var regex = new RegExp("(.*?)\.(pdf)$");
        if (!(regex.test(name))) {
            $('#DocFile').val('');
            alert('Please select correct file format');
            return false;
        }

        if (files[0].size > 2097152) // 2 mb for bytes.
        {
            $('#DocFile').val('');
            alert("File size must under 2mb!");
            return false;
        }
        //var myID = 3; //uncomment this to make sure the ajax URL works
        if (files.length > 0) {
            if (window.FormData !== undefined) {
                var data = new FormData();
                for (var x = 0; x < files.length; x++) {
                    data.append("file" + x, files[x]);
                }

                $.ajax({
                    type: "POST",
                    url: MyApp.rootPath + 'Home/UploadManager?FolderName=' + FolderName + '&PrNo=' + prNo + '&DocName=' + DocName + '&TrackNo=' + trackNo,
                    contentType: false,
                    processData: false,
                    data: data,
                    success: function (resposnse) {
                        if (resposnse.Message === "done") {
                            //$scope.DocTrackNo = resposnse.TrackNo;
                            $scope.GetDocinfo($scope.uiID);
                            // toastr.success("Successfully Uploaded!");
                        } else {
                            toastr.warning(" Upload Failed!");
                        }
                    },
                    error: function (xhr, status, p3, p4) {
                        var err = "Error " + " " + status + " " + p3 + " " + p4;
                        if (xhr.responseText && xhr.responseText[0] == "{")
                            err = JSON.parse(xhr.responseText).Message;
                        console.log(err);
                    }
                });
            } else {
                alert("This browser doesn't support HTML5 file uploads!");
            }
        }
    };

    $scope.GetDocinfo = function (TrackNo) {
        $scope.gridDocOptions.data = [];
        $http({
            method: "POST",
            url: MyApp.rootPath + "Home/GetDocInfo",
            params: { PrNo: $scope.ProposalNo, FormName: "frmMFRDosageFormAnalysis", TrackNo: TrackNo }
        }).then(function (response) {
            if (response.data.length > 0) {
                //$('#TSDProjectWiseVendorInfoModal').modal('show');
                $scope.gridDocOptions.data = response.data;
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    }

    //*****************Get Proposal Info ************

    $scope.GetProposalInfo = function () {
        $http({
            method: "GET",
            url: MyApp.rootPath + "MFRDosageFormAnalysis/GetAllProposalFromMFR",
            params: { department: $scope.frmMFRDosageFormAnalysis.Department }
        }).then(function (response) {
            if (response.data != "") {
                $('#AllProposalModal').modal('show');
                //$scope.gridAllProposalOptions.columnDefs[1].visible = false;
                //$scope.gridAllProposalOptions.columnDefs[6].visible = false;
                //$scope.gridAllProposalOptions.columnDefs[7].visible = false;
                //$scope.gridAllProposalOptions.columnDefs[2].width = "10%";
                //$scope.gridAllProposalOptions.columnDefs[4].width = "48%";
                //$scope.gridAllProposalOptions.columnDefs[5].width = "48%";
                $scope.gridAllProposalOptions.data = response.data;
            } else {
                toastr.warning("No Data Found!");
            }
        }, function () {
            toastr.warning("Error Occurred");
        });
    };

    //***********all proposal grid*********************
    var columnAllProposalList = [

        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "450" },
        { name: 'DosageName', displayName: "Dosage Form", width: "400" }

    ];

    $scope.gridAllProposalOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllProposalList,
        rowTemplate: rowTemplate()
    };

    function rowTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowDblClickComp = function (row) {
        $scope.Reset();
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        if (row.entity.MfrID != undefined) {
            $scope.uiID = row.entity.MfrID;
            $scope.uiCode = row.entity.MfrNo;
            $scope.Status = row.entity.MfrStatus;
            //$scope.SplAvailableDosage = row.entity.SplAvailableDosage;
            //$scope.RecommandedDosage = row.entity.RecommandedDosage;

            $scope.ImpactOnExistingProduct = row.entity.ImpactOnExistingProduct;
            $scope.ClinicalAdvantage = row.entity.ClinicalAdvantage;
            $scope.PreparedByComments = row.entity.PreparedByComments;
            $scope.Remarks = row.entity.Remarks;

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRDosageFormAnalysis/GetMfrAvailableDose",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data != "") {
                    //$('#AllProposalModal').modal('show');
                    $scope.gridAvailableDosageOptions.data = response.data;
                }
                //else {
                //   toastr.warning("No Data Found!");
                // }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRDosageFormAnalysis/GetMfrDoseStrategy",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data != "") {
                    //$('#AllProposalModal').modal('show');
                    $scope.gridDosageStrategyOptions.data = response.data;
                }
                //else {
                //   toastr.warning("No Data Found!");
                // }
            }, function () {
                toastr.warning("Error Occurred");
            });

            //$http({
            //    method: "POST",
            //    url: MyApp.rootPath + "Home/GetDocInfo",
            //    data: { ProposalNo: $scope.ProposalNo, FormName: "frmMFRDosageFormAnalysis" }
            //}).then(function (response) {
            //    if (response.data != "") {
            //        //$('#TSDProjectWiseVendorInfoModal').modal('show');
            //        $scope.gridDocOptions.data = response.data;
            //    } else {
            //        //toastr.warning("No Data Found!");
            //    }
            //}, function () {
            //    toastr.warning("Error Occurred");
            //});
            $scope.btnSaveValue = "Update";
        }

        $('#AllProposalModal').modal('hide');
        //$scope.GetDocinfo($scope.uiID);
    };

    //***********all proposal grid*********************
    var columnAllMFRDosageList = [
        { name: 'MfrID', displayName: "MfrID", visible: false },
        { name: 'MfrNo', displayName: "Mfr No", width: "100" },
        { name: 'ProposalNo', displayName: "Proposal No", width: "100" },
        { name: 'MfrStatus', displayName: "Status", visible: false },
        { name: 'GenericStrength', displayName: "Generic & Strength", width: "250" },
        { name: 'DosageName', displayName: "Dosage Form", width: "200" },
        //{ name: 'SplAvailableDosage', displayName: "Spl Available Dosage", width: "150" },
        //{ name: 'RecommandedDosage', displayName: "Recommanded Dosage", width: "150" },
        { name: 'ImpactOnExistingProduct', displayName: "Impact On Existing Product", visible: false },
        { name: 'ClinicalAdvantage', displayName: "Clinical Advantage", visible: false },
        { name: 'PreparedByComments', displayName: "Prepared By Comments", visible: false },
        { name: 'Remarks', displayName: "Remarks", visible: false }

    ];

    $scope.gridAllMFRDosageOptions = {
        enableFiltering: true,
        enableSorting: true,
        enableColumnResizing: true,
        paginationPageSizes: [8, 16, 24],
        paginationPageSize: 8,
        columnDefs: columnAllMFRDosageList,
        rowTemplate: rowMFRDosageTemplate()
    };

    function rowMFRDosageTemplate() {
        return '<div  ng-dblclick="grid.appScope.rowMFRDosageDblClickComp(row)" >' +
            '  <div ng-repeat="(colRenderIndex, col) in colContainer.renderedColumns track by col.colDef.name" class="ui-grid-cell" ng-class="{ \'ui-grid-row-header-cell\': col.isRowHeader }"  ui-grid-cell></div></div>';
    }
    $scope.rowMFRDosageDblClickComp = function (row) {
        $scope.Reset();
        $scope.DocTrackNo = "";
        $scope.ProposalNo = row.entity.ProposalNo;
        $scope.GenericStrength = row.entity.GenericStrength;
        $scope.DosageName = row.entity.DosageName;
        if (row.entity.MfrID != undefined) {
            $scope.uiID = row.entity.MfrID;
            $scope.uiCode = row.entity.MfrNo;
            $scope.Status = row.entity.MfrStatus;
            //$scope.SplAvailableDosage = row.entity.SplAvailableDosage;
            //$scope.RecommandedDosage = row.entity.RecommandedDosage;

            $scope.ImpactOnExistingProduct = row.entity.ImpactOnExistingProduct;
            $scope.ClinicalAdvantage = row.entity.ClinicalAdvantage;
            $scope.PreparedByComments = row.entity.PreparedByComments;
            $scope.Remarks = row.entity.Remarks;

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRDosageFormAnalysis/GetMfrAvailableDose",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data != "") {
                    //$('#AllProposalModal').modal('show');
                    $scope.gridAvailableDosageOptions.data = response.data;
                }
                //else {
                //   toastr.warning("No Data Found!");
                // }
            }, function () {
                toastr.warning("Error Occurred");
            });

            $http({
                method: "POST",
                url: MyApp.rootPath + "MFRDosageFormAnalysis/GetMfrDoseStrategy",
                data: { MfrNo: $scope.uiCode }
            }).then(function (response) {
                if (response.data != "") {
                    //$('#AllProposalModal').modal('show');
                    $scope.gridDosageStrategyOptions.data = response.data;
                }
                //else {
                //   toastr.warning("No Data Found!");
                // }
            }, function () {
                toastr.warning("Error Occurred");
            });
            $scope.btnSaveValue = "Update";
        }

        $('#AllMFRDosageModal').modal('hide');
        $scope.GetDocinfo($scope.uiID);
    };

    //******** Save Data***********************

    $scope.SaveData = function () {
        //alert($scope.EndDate);
        //var trackNo = '';
        //if ($scope.uiID == undefined) {
        //    trackNo = $scope.DocTrackNo;
        //} else {
        //    trackNo = $scope.uiID;
        //}
        $scope.MfrMstDb = {};
        $scope.MfrMstDb.MfrID = $scope.uiID;
        $scope.MfrMstDb.MfrNo = $scope.uiCode;
        $scope.MfrMstDb.Department = $scope.frmMFRDosageFormAnalysis.Department;
        $scope.MfrMstDb.ProposalNo = $scope.ProposalNo;
        //$scope.MfrMstDb.SplAvailableDosage = $scope.SplAvailableDosage;
        //$scope.MfrMstDb.RecommandedDosage = $scope.RecommandedDosage;
        $scope.MfrMstDb.MfrStatus = $scope.Status;

        //$scope.MfrMstDb.Status = $scope.Status;
        $scope.MfrMstDb.ImpactOnExistingProduct = $scope.ImpactOnExistingProduct;
        $scope.MfrMstDb.ClinicalAdvantage = $scope.ClinicalAdvantage;
        $scope.MfrMstDb.PreparedByComments = $scope.PreparedByComments;
        $scope.MfrMstDb.Remarks = $scope.Remarks;
        var mfrAvailableDoseDtlDb = $scope.gridAvailableDosageOptions.data;
        var mfrDoseStrategyDtlDb = $scope.gridDosageStrategyOptions.data;
        var gridDocOptionsData = $scope.gridDocOptions.data;

        $http({
            method: "post",
            url: MyApp.rootPath + "MFRDosageFormAnalysis/InsertOrUpdateMFRMST",
            datatype: "json",
            //data: { proposalMst: $scope.SaveDb, proposalMarketBdDtl: existingProductData, proposalReferenceDtl: referenceProductData }
            data: { MfrMstDb: $scope.MfrMstDb, MfrAvailableDoseDtlDb: mfrAvailableDoseDtlDb, MfrDoseStrategyDtlDb: mfrDoseStrategyDtlDb, formName: $scope.FormTitle, deptName: $scope.MenuName }
        }).then(function (response) {
            if (response.data.Status == "Yes") {
                OperationMsg(response.data.Mode);
                //$scope.uiCode = response.data.Code;
                $scope.uiID = response.data.ID;
                $scope.uiCode = response.data.Code;
                $scope.btnSaveValue = "Update";
                $scope.isDisabled = true;
            } else {
                toastr.error("Failed!");
            }
        });
    };

    //*******************Reset***************************************************//
    $scope.Reset = function () {
        //alert($scope.EndDate);
        //$scope.DocTrackNo = "";
        $scope.uiID = "";
        $scope.uiCode = "";
        $scope.ProposalNo = "";
        //$scope.SplAvailableDosage = "";
        //$scope.RecommandedDosage = "";
        $scope.Status = "Active";

        //$scope.MfrMstDb.Status = $scope.Status;
        $scope.ImpactOnExistingProduct = "";
        $scope.ClinicalAdvantage = "";
        $scope.PreparedByComments = "";
        $scope.Remarks = "";
        $scope.gridAvailableDosageOptions.data = [];
        $scope.gridDosageStrategyOptions.data = [];
        $scope.gridDocOptions.data = [];
        var fileElement = angular.element('#DocFile');
        angular.element(fileElement).val(null);
        $scope.DocName = "";
        $scope.GenericStrength = "";
        $scope.DosageName = "";
        $scope.MFRDosageFormAnalysisDate = $.datepicker.formatDate('dd/mm/yy', new Date());

        $scope.btnSaveValue = "Save";

        //$scope.DocFile = null;
        //angular.element("input[type='file']").val(null);
    };
});