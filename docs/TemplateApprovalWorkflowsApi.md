# .TemplateApprovalWorkflowsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getTemplateApprovalWorkflow**](TemplateApprovalWorkflowsApi.md#getTemplateApprovalWorkflow) | **GET** /public/beta/templates/{template_id}/approval-workflow | [Beta] Get Template Approval Workflow
[**updateTemplateApprovalWorkflow**](TemplateApprovalWorkflowsApi.md#updateTemplateApprovalWorkflow) | **PUT** /public/beta/templates/{template_id}/approval-workflow | [Beta] Update Template Approval Workflow


# **getTemplateApprovalWorkflow**
> ApprovalWorkflowResponse getTemplateApprovalWorkflow()

Retrieves the Submit for approval configuration on a template. Learn more about [approval workflows](https://support.pandadoc.com/en/?q=Approval+workflow). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateApprovalWorkflowsApi(configuration);

const body:pd_api.TemplateApprovalWorkflowsApiGetTemplateApprovalWorkflowRequest = {
  // string | Unique identifier of the template.
  templateId: "BhVzRcxH9Z2LgfPPGXFUBa",
};

apiInstance.getTemplateApprovalWorkflow(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] | Unique identifier of the template. | defaults to undefined


### Return type

**ApprovalWorkflowResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully retrieved the Submit for approval configuration. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateTemplateApprovalWorkflow**
> ApprovalWorkflowResponse updateTemplateApprovalWorkflow(approvalWorkflowRequest)

Creates or replaces the Submit for approval configuration on a template. A template has at most one configuration; this operation always writes the full desired end-state. `steps` lists the stages in the approval order and must contain at least one stage. The property name stays `steps` so it matches `selected_approvers.steps` on Send Document. Learn more about [approval workflows](https://support.pandadoc.com/en/?q=Approval+workflow). 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.TemplateApprovalWorkflowsApi(configuration);

const body:pd_api.TemplateApprovalWorkflowsApiUpdateTemplateApprovalWorkflowRequest = {
  // string | Unique identifier of the template.
  templateId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // ApprovalWorkflowRequest | Full replacement of the Submit for approval configuration.
  approvalWorkflowRequest: {
    isEnabled: true,
    isOrderingEnabled: true,
    isEditingAllowed: false,
    steps: [
      ,
    ],
  },
};

apiInstance.updateTemplateApprovalWorkflow(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **approvalWorkflowRequest** | **ApprovalWorkflowRequest**| Full replacement of the Submit for approval configuration. |
 **templateId** | [**string**] | Unique identifier of the template. | defaults to undefined


### Return type

**ApprovalWorkflowResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Successfully created or replaced the Submit for approval configuration. |  -  |
**400** | Bad Request error |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found error |  -  |
**429** | Too many requests error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

