// TODO: better import syntax?
import {BaseAPIRequestFactory, RequiredError, COLLECTION_FORMATS} from './baseapi';
import {Configuration} from '../configuration';
import {RequestContext, HttpMethod, ResponseContext, HttpFile, HttpInfo} from '../http/http';
import * as FormData from "form-data";
import { URLSearchParams } from 'url';
import {ObjectSerializer} from '../models/ObjectSerializer';
import {ApiException} from './exception';
import {canConsumeForm, isCodeInRange} from '../util';
import { readRawBodyAndParse, tryParseRawBody } from '../pandadoc/httpErrorBody';
import {SecurityAuthentication} from '../auth/auth';


import { ApiError } from '../models/ApiError';
import { PrivacySettings } from '../models/PrivacySettings';
import { PrivacySettingsUpdateRequest } from '../models/PrivacySettingsUpdateRequest';

/**
 * no description
 */
export class WorkspacePrivacySettingsApiRequestFactory extends BaseAPIRequestFactory {

    /**
     * Returns the privacy settings currently in effect for a workspace in your organization.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  List workspaces with `GET /public/v1/workspaces` when you need workspace ids. 
     * [Beta] Workspace Privacy Settings Details
     * @param workspaceId Workspace id.
     */
    public async getWorkspacePrivacySettings(workspaceId: string, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'workspaceId' is not null or undefined
        if (workspaceId === null || workspaceId === undefined) {
            throw new RequiredError("WorkspacePrivacySettingsApi", "getWorkspacePrivacySettings", "workspaceId");
        }


        // Path Params
        const localVarPath = '/public/beta/privacy-settings/workspaces/{workspace_id}'
            .replace('{' + 'workspace_id' + '}', encodeURIComponent(String(workspaceId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.GET);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["apiKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["oauth2"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

    /**
     * Updates one or more AI privacy settings for a workspace in your organization.  This is a PATCH: include only the fields you want to change. Fields you omit keep their current values. Unknown properties are ignored.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  ## Writable fields  - `ai_features_enabled` - `ai_on_premises_processing_enabled` - `ai_cloud_third_party_enabled` - `ai_third_party_training_enabled`  HIPAA (`hipaa_compliance_enabled`), 21 CFR Part 11 (`cfr11_compliance_enabled`), and `ai_on_premises_training_enabled` are returned on read but cannot be changed through this endpoint.  ## Cascades  - Setting `ai_features_enabled` to `false` also turns off   `ai_on_premises_processing_enabled`, `ai_cloud_third_party_enabled`,   `ai_on_premises_training_enabled`, and `ai_third_party_training_enabled`. - When `hipaa_compliance_enabled` is `true` for the workspace, the same   AI fields are forced off, including values sent in the same request. 
     * [Beta] Update Workspace Privacy Settings
     * @param workspaceId Workspace id.
     * @param privacySettingsUpdateRequest AI privacy settings to change. Omit fields you want to leave unchanged.
     */
    public async updateWorkspacePrivacySettings(workspaceId: string, privacySettingsUpdateRequest: PrivacySettingsUpdateRequest, _options?: Configuration): Promise<RequestContext> {
        let _config = _options || this.configuration;

        // verify required parameter 'workspaceId' is not null or undefined
        if (workspaceId === null || workspaceId === undefined) {
            throw new RequiredError("WorkspacePrivacySettingsApi", "updateWorkspacePrivacySettings", "workspaceId");
        }


        // verify required parameter 'privacySettingsUpdateRequest' is not null or undefined
        if (privacySettingsUpdateRequest === null || privacySettingsUpdateRequest === undefined) {
            throw new RequiredError("WorkspacePrivacySettingsApi", "updateWorkspacePrivacySettings", "privacySettingsUpdateRequest");
        }


        // Path Params
        const localVarPath = '/public/beta/privacy-settings/workspaces/{workspace_id}'
            .replace('{' + 'workspace_id' + '}', encodeURIComponent(String(workspaceId)));

        // Make Request Context
        const requestContext = _config.baseServer.makeRequestContext(localVarPath, HttpMethod.PATCH);
        requestContext.setHeaderParam("Accept", "application/json, */*;q=0.8")


        // Body Params
        const contentType = ObjectSerializer.getPreferredMediaType([
            "application/json"
        ]);
        requestContext.setHeaderParam("Content-Type", contentType);
        const serializedBody = ObjectSerializer.stringify(
            ObjectSerializer.serialize(privacySettingsUpdateRequest, "PrivacySettingsUpdateRequest", ""),
            contentType
        );
        requestContext.setBody(serializedBody);

        let authMethod: SecurityAuthentication | undefined;
        // Apply auth methods
        authMethod = _config.authMethods["apiKey"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        // Apply auth methods
        authMethod = _config.authMethods["oauth2"]
        if (authMethod?.applySecurityAuthentication) {
            await authMethod?.applySecurityAuthentication(requestContext);
        }
        
        const defaultAuth: SecurityAuthentication | undefined = _config?.authMethods?.default
        if (defaultAuth?.applySecurityAuthentication) {
            await defaultAuth?.applySecurityAuthentication(requestContext);
        }

        return requestContext;
    }

}

export class WorkspacePrivacySettingsApiResponseProcessor {

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to getWorkspacePrivacySettings
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async getWorkspacePrivacySettingsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<PrivacySettings >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: PrivacySettings = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PrivacySettings", ""
            ) as PrivacySettings;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Bad Request error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("401", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Authentication error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Permission error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Not found error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Too many requests error", body, response.headers, rawBody, rawBodyParsed);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: PrivacySettings = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PrivacySettings", ""
            ) as PrivacySettings;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        const rawBodyAny: string | Buffer | undefined = await response.getBodyAsAny();
        let rawBody: string | undefined = undefined;
        let rawBodyParsed: any = rawBodyAny;
        if (typeof rawBodyAny === "string") {
            rawBody = rawBodyAny;
            rawBodyParsed = tryParseRawBody(rawBodyAny, contentType);
        }
        throw new ApiException<string | Buffer | undefined>(response.httpStatusCode, "Unknown API Status Code!", rawBodyAny, response.headers, rawBody, rawBodyParsed);
    }

    /**
     * Unwraps the actual response sent by the server from the response context and deserializes the response content
     * to the expected objects
     *
     * @params response Response returned by the server for a request to updateWorkspacePrivacySettings
     * @throws ApiException if the response code was not in [200, 299]
     */
     public async updateWorkspacePrivacySettingsWithHttpInfo(response: ResponseContext): Promise<HttpInfo<PrivacySettings >> {
        const contentType = ObjectSerializer.normalizeMediaType(response.headers["content-type"]);
        if (isCodeInRange("200", response.httpStatusCode)) {
            const body: PrivacySettings = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PrivacySettings", ""
            ) as PrivacySettings;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }
        if (isCodeInRange("400", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Bad Request error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("401", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Authentication error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("403", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Permission error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("404", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Not found error", body, response.headers, rawBody, rawBodyParsed);
        }
        if (isCodeInRange("429", response.httpStatusCode)) {
            const { rawBody, rawBodyParsed } = await readRawBodyAndParse(response, contentType);
            const body: ApiError = ObjectSerializer.deserialize(
                rawBodyParsed,
                "ApiError", ""
            ) as ApiError;
            throw new ApiException<ApiError>(response.httpStatusCode, "Too many requests error", body, response.headers, rawBody, rawBodyParsed);
        }

        // Work around for missing responses in specification, e.g. for petstore.yaml
        if (response.httpStatusCode >= 200 && response.httpStatusCode <= 299) {
            const body: PrivacySettings = ObjectSerializer.deserialize(
                ObjectSerializer.parse(await response.body.text(), contentType),
                "PrivacySettings", ""
            ) as PrivacySettings;
            return new HttpInfo(response.httpStatusCode, response.headers, response.body, body);
        }

        const rawBodyAny: string | Buffer | undefined = await response.getBodyAsAny();
        let rawBody: string | undefined = undefined;
        let rawBodyParsed: any = rawBodyAny;
        if (typeof rawBodyAny === "string") {
            rawBody = rawBodyAny;
            rawBodyParsed = tryParseRawBody(rawBodyAny, contentType);
        }
        throw new ApiException<string | Buffer | undefined>(response.httpStatusCode, "Unknown API Status Code!", rawBodyAny, response.headers, rawBody, rawBodyParsed);
    }

}

